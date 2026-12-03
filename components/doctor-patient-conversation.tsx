"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mic, MicOff, Copy, Loader2, Save } from "lucide-react"
import { toast } from "sonner"
import api from "@/lib/api"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import type { MedicalRecord, PaginatedResponse } from "@/lib/types"

interface DoctorPatientConversationProps {
  patientId?: string
}

interface DiagnosisItem {
  condition: string
  confidence: string
  reasoning: string
}

interface AIDiagnosisResponse {
  patientId: string
  recordSummary: string
  aiDiagnosis: {
    summary: string
    symptoms: string[]
    possibleDiagnoses: DiagnosisItem[]
    recommendedTests: string[]
  }
}

export default function DoctorPatientConversation({ patientId }: DoctorPatientConversationProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [aiDiagnosis, setAiDiagnosis] = useState<AIDiagnosisResponse | null>(null)
  const [isGeneratingAI, setIsGeneratingAI] = useState(false)
  const [selectedMedicalRecords, setSelectedMedicalRecords] = useState<MedicalRecord[]>([])
  const [isSavingToRecord, setIsSavingToRecord] = useState(false)
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)
  const [selectedRecordId, setSelectedRecordId] = useState<string>("")
  const [hasSearched, setHasSearched] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [recordsLimit] = useState(30)
  const [recordsPage, setRecordsPage] = useState(1)
  const [recordsTotalPages, setRecordsTotalPages] = useState(1)
  const [records, setRecords] = useState<MedicalRecord[]>([])
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = "en-US"

      recognitionRef.current.onresult = (event: any) => {
        let fullTranscript = ""
        for (let i = 0; i < event.results.length; i++) {
          const transcriptPart = event.results[i][0].transcript
          fullTranscript += transcriptPart + " "
        }
        setTranscript(fullTranscript.trim())
      }

      recognitionRef.current.onerror = (event: any) => {
        if (event.error !== "no-speech") {
          toast.error(`Transcription error: ${event.error}`)
          console.log(`Transcription error: ${event.error}, \n Event Object: ${event}`,event,event.error)
        }
      }
    }
  }, [])

  useEffect(() => {
    console.log(aiDiagnosis)
  }, [aiDiagnosis])

  useEffect(() => {
    if (patientId) {
      fetchMedicalRecords(1)
    }
  }, [patientId])

  const toggleRecording = async () => {
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setTranscript("")
      setAiDiagnosis(null)

      // Start speech recognition
      if (recognitionRef.current) {
        recognitionRef.current.start()
      }

      toast.success("Recording started")
    } catch (error) {
      console.error("Recording error:", error)
      toast.error("Failed to start recording. Please check microphone permissions.")
    }
  }

  const stopRecording = async () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)

      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }

      toast.success("Recording stopped")
    }
  }

  const getAIDiagnosis = async () => {
    if (!patientId) {
      toast.error("Please select a patient first")
      return
    }

    if (!transcript.trim()) {
      toast.error("No transcript captured. Please record a conversation first.")
      return
    }

    setIsGeneratingAI(true)
    try {
      const response = await api.post<AIDiagnosisResponse>("/medical-record/ai-diagnosis", {
        patientId,
        transcript,
      })

      setAiDiagnosis(response.data)
      toast.success("AI diagnosis generated successfully")
    } catch (error: any) {
      console.error("AI diagnosis error:", error)
      toast.error(error.response?.data?.message || "Failed to generate AI diagnosis")
    } finally {
      setIsGeneratingAI(false)
    }
  }

  const saveAIDiagnosisToRecord = async () => {
    if (!selectedRecordId || !aiDiagnosis) {
      toast.error("Please select a medical record and ensure AI diagnosis is generated")
      return
    }

    setIsSavingToRecord(true)
    try {
      await api.patch(`/medical-record/${selectedRecordId}`, {
        aiDiagnosis: aiDiagnosis.aiDiagnosis,
      })

      toast.success("AI diagnosis saved to medical record")
      setIsSaveDialogOpen(false)
      setSelectedRecordId("")
    } catch (error: any) {
      console.error("Save to record error:", error)
      toast.error(error.response?.data?.message || "Failed to save AI diagnosis to record")
    } finally {
      setIsSavingToRecord(false)
    }
  }

  const fetchMedicalRecords = async (page = 1) => {
    if (!patientId?.trim()) {
      toast.error("Please enter a Patient ID to search")
      return
    }

    setIsLoading(true)
    setHasSearched(true)
    try {
      const url = `/medical-record/patient?patientId=${patientId}&page=${page}&limit=${recordsLimit}`
      const response = await api.get<PaginatedResponse<MedicalRecord>>(url)
      setRecords(response.data.data)
      setRecordsPage(response.data.page)
      setRecordsTotalPages(response.data.totalPages)
      toast.success(`Loaded ${response.data.data.length} medical record(s)`)
    } catch (error) {
      console.error("[v0] Fetch medical records error:", error)
      toast.error("Failed to load medical records.")
      setRecords([])
    } finally {
      setIsLoading(false)
    }
  }

  const copyDiagnosis = () => {
    if (aiDiagnosis) {
      const diagnosisText = `
Summary: ${aiDiagnosis.aiDiagnosis.summary}

Symptoms: ${aiDiagnosis.aiDiagnosis.symptoms.join(", ") || "None identified"}

Possible Diagnoses: ${aiDiagnosis.aiDiagnosis.possibleDiagnoses.map(d => `${d.condition} (${d.confidence}) - ${d.reasoning}`).join("\n") || "None identified"}

Recommended Tests: ${aiDiagnosis.aiDiagnosis.recommendedTests.join(", ") || "None recommended"}
      `.trim()
      navigator.clipboard.writeText(diagnosisText)
      toast.success("Diagnosis copied to clipboard")
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
        <CardHeader>
          <CardTitle>Doctor-Patient Conversation</CardTitle>
          <CardDescription>Record a conversation between doctor and patient for AI analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Button
              onClick={toggleRecording}
              className={`w-full py-6 text-lg font-semibold transition-all ${
                isRecording ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-primary hover:bg-primary/90"
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="h-5 w-5 mr-2" />
                  Stop Recording
                </>
              ) : (
                <>
                  <Mic className="h-5 w-5 mr-2" />
                  Start Recording
                </>
              )}
            </Button>
          </div>

          {transcript && (
            <div className="bg-white/70 backdrop-blur-sm border border-white/15 shadow-md rounded-md p-4 space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Conversation Transcript:</p>
              <p className="text-sm whitespace-pre-wrap max-h-64 overflow-y-auto">{transcript}</p>
              <div className="flex gap-2">
                <Button onClick={() => setTranscript("")} variant="outline" className="flex-1">
                  Clear
                </Button>
                <Button
                  onClick={() => {
                    navigator.clipboard.writeText(transcript)
                    toast.success("Transcript copied to clipboard")
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
            </div>
          )}

          <Button
            onClick={getAIDiagnosis}
            disabled={isGeneratingAI || !transcript.trim()}
            className="w-full bg-primary hover:bg-primary/90 text-white"
          >
            {isGeneratingAI ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating AI Diagnosis...
              </>
            ) : (
              "Get AI Diagnosis"
            )}
          </Button>

          {aiDiagnosis && (
            <div className="bg-white/70 backdrop-blur-sm border border-white/15 shadow-md rounded-md p-4 space-y-3">
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Summary</p>
                  <p className="text-sm whitespace-pre-wrap bg-background/50 rounded p-3 max-h-32 overflow-y-auto">
                    {aiDiagnosis.aiDiagnosis.summary}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Symptoms Identified</p>
                  <p className="text-sm">{aiDiagnosis.aiDiagnosis.symptoms.join(", ") || "None identified"}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Possible Diagnoses</p>
                  <div className="space-y-2">
                    {aiDiagnosis.aiDiagnosis.possibleDiagnoses.length > 0 ? (
                      aiDiagnosis.aiDiagnosis.possibleDiagnoses.map((diagnosis, index) => (
                        <div key={index} className="text-sm bg-background/50 rounded p-3">
                          <p className="font-medium">{diagnosis.condition}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Confidence: <span className="font-semibold">{diagnosis.confidence}</span>
                          </p>
                          <p className="text-xs mt-2">{diagnosis.reasoning}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm">None identified</p>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Recommended Tests</p>
                  <p className="text-sm">{aiDiagnosis.aiDiagnosis.recommendedTests.join(", ") || "None recommended"}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <Button variant="outline" onClick={copyDiagnosis} className="flex-1 bg-transparent">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>

                <Dialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="flex-1 bg-primary hover:bg-primary/90 text-white">
                      <Save className="h-4 w-4 mr-2" />
                      Save to Record
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Save AI Diagnosis to Medical Record</DialogTitle>
                      <DialogDescription>Select a patient medical record to attach this AI diagnosis</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="record-select">Select Medical Record</Label>
                        <select
                          id="record-select"
                          value={selectedRecordId}
                          onChange={(e) => setSelectedRecordId(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Load medical records</option>
                          {records.map((record) => (
                            <option key={record.id} value={record.id}>
                              {record.user?.name || `Record ${record.id.slice(0, 8)}`} (
                              {new Date(record.visitDate).toLocaleDateString()})
                            </option>
                          ))}
                        </select>
                        {selectedMedicalRecords.length === 0 && (
                          <p className="text-xs text-muted-foreground">
                            Enter patient ID in Medical Records to load records
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsSaveDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button
                          onClick={saveAIDiagnosisToRecord}
                          disabled={isSavingToRecord || !selectedRecordId}
                          className="flex-1 bg-primary hover:bg-primary/90 text-white"
                        >
                          {isSavingToRecord ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            "Save Diagnosis"
                          )}
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
