
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { format } from "date-fns"

const availableTimes = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM",
]

export default function BookingForm({ doctorName }: { doctorName: string }) {
  const [date, setDate] = useState<Date | undefined>()
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isClient, setIsClient] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    setIsClient(true)
    setDate(new Date())
  }, [])


  const handleBooking = () => {
    if (!date || !selectedTime) {
      toast({
        title: "Incomplete Selection",
        description: "Please select a date and time for your appointment.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Appointment Booked!",
      description: `Your appointment with ${doctorName} is confirmed for ${format(date, "PPP")} at ${selectedTime}.`,
    })
    setSelectedTime(null)
  }

  if (!isClient) {
    return <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Book an Appointment</CardTitle>
        <CardDescription>Select a date and time to schedule your consultation.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-md border h-[305px] w-[280px] animate-pulse bg-muted"></div>
            <div className="space-y-4">
                 <div className="h-5 w-48 animate-pulse bg-muted rounded-md"></div>
                 <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mb-6">
                    {availableTimes.map((time) => (
                        <div key={time} className="h-10 w-full animate-pulse bg-muted rounded-md"></div>
                    ))}
                 </div>
                 <div className="h-10 w-full animate-pulse bg-muted rounded-md"></div>
            </div>
        </div>
      </CardContent>
    </Card>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Book an Appointment</CardTitle>
        <CardDescription>Select a date and time to schedule your consultation with {doctorName}.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8">
        <div className="flex justify-center">
            <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
                disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
            />
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-center md:text-left">
            Available Times for {date ? format(date, "PPP") : "selected date"}
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mb-6">
            {availableTimes.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </Button>
            ))}
          </div>
          <Button 
            className="w-full" 
            onClick={handleBooking}
            disabled={!date || !selectedTime}
          >
            Confirm Appointment
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
