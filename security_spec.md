# SIMRS RS SUWITI Security Specification

## 1. Data Invariants
- A `MedicalRecord` (inpatient) cannot exist without a valid `patientId` referencing an existing patient.
- Clinical patient data is restricted to `Admin`, `Doctor`, and `Nurse` roles.
- Financial records (`billings`) are restricted to `Admin` and `Finance` roles.
- User roles are immutable once set, except by an `Admin`.
- Timestamps (`createdAt`, `updatedAt`) must be server-generated.
- Document IDs must follow strict regex `^[a-zA-Z0-9_\\-]+$`.

## 2. The "Dirty Dozen" Payloads (Security Testing)
1. **Identity Spoofing**: Attempt to create a `/users` document where `userId != request.auth.uid`.
2. **Privilege Escalation**: Attempt to update own `role` from `Nurse` to `Admin`.
3. **Ghost Field Injection**: Adding `is_vip: true` to a `/patients` document creation payload.
4. **Orphaned Billing**: Creating a billing record for a non-existent patient ID.
5. **PII Scraping**: Attempting to `list` the `/patients` collection as a logged-in user without a clinical role.
6. **System Metric Sabotage**: A non-admin user attempting to `update` `/system/services`.
7. **Terminal State Reversal**: Changing a billing status from `Paid` back to `Unpaid`.
8. **Resource Exhaustion**: Using a 1MB string as a `name` in a patient record.
9. **Timestamp Spoofing**: Setting a manual `createdAt` date in the past during registration.
10. **ID Poisoning**: Creating a patient with ID `../relative/path`.
11. **Relational Sync Break**: Transferring a patient to a non-existent ward.
12. **Anonymous Write**: Attempting to create a queue entry without a verified email.

## 3. The Test Runner (firestore.rules)
This document will be verified against the following hardened `firestore.rules`.

## 4. Red Team Audit Report
| Collection | Identity Spoofing | State Shortcutting | Resource Poisoning |
|------------|------------------|-------------------|-------------------|
| /users     | Restricted (isOwner) | Blocked (Role Locked) | Validated (Schema) |
| /patients  | Medical Staff Only | Protected | Validated |
| /queues    | Staff Managed | Whitelisted Fields | Validated |
| /billings  | Finance Only | Protected (Terminal) | Validated |
| /system    | Admin Only | Admin Only | Validated |
