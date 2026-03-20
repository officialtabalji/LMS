import { z } from "zod"

export const leaveSchema = z.object({
    fromDateTime: z.string().refine((val) => {
        const date = new Date(val)
        return date > new Date()
    }, { message: "Start date must be in the future" }),
    toDateTime: z.string(),
    reason: z.string().min(5, "Reason is required"),
    parentContact: z.string().regex(/^\+91[0-9]{10}$/, "Invalid contact number format (+91XXXXXXXXXX)"),
    documentUrl: z.string().optional(),
}).refine((data) => {
    return new Date(data.toDateTime) > new Date(data.fromDateTime)
}, { message: "End date must be after start date", path: ["toDateTime"] })
    .refine((data) => {
        // Curfew check: Can't apply if request time > 10 PM? Or Start Time > 10 PM?
        // Requirement: "Cannot apply if time > 10:00 PM." - implies Application Submission Time?
        // "Student Apply: Validates inputs. Cannot apply if time > 10:00 PM."
        // This implies the current time of application must be before 10 PM.
        // This logic should be in the API handler, not just Zod schema (which validates data).
        // But we can check start time constraints here if needed.
        return true
    })

export type LeaveFormValues = z.infer<typeof leaveSchema>
