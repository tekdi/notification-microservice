// First generated from graduation-portal/docs/nudges-notifications-enriched.csv; titles and email HTML edited here.
export interface SeedTemplate {
  context: string;
  key: string;
  title: string;
  status: 'published' | 'draft';
  tags: string[];
  inAppTitle: string;
  inAppBody: string;
  emailSubject: string;
  emailBody: string;
  link: string;
}

export const NUDGE_NOTIFICATION_TEMPLATES: SeedTemplate[] = [
  {
    "context": "COACH_NOTIFICATION",
    "key": "PARTICIPANTS_ASSIGNED",
    "title": "Coach Notification: When supervisor assigns participants",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Participants Assigned",
    "inAppBody": "{count} participant(s) have been assigned to you.",
    "emailSubject": "Participants Assigned",
    "emailBody": "<p>Hello,</p><p>{count} participant(s) have been assigned to you.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "PARTICIPANT_NOT_ONBOARDED_2W",
    "title": "Coach Nudge: Assigned participant not contacted/onboarded for 2 weeks",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Participant Not Onboarded for 2 Weeks",
    "inAppBody": "{participantName} has not been onboarded for 2 weeks.",
    "emailSubject": "Participant Not Onboarded for 2 Weeks",
    "emailBody": "<p>Hello,</p><p>{participantName} has not been onboarded for 2 weeks.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "PARTICIPANT_NOT_ONBOARDED_1M",
    "title": "Coach Nudge: Assigned participant not contacted/onboarded for 1 month",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Participant Not Onboarded for 1 Month",
    "inAppBody": "{participantName} has not been onboarded for 1 month. Please follow up or update status.",
    "emailSubject": "Participant Not Onboarded for 1 Month",
    "emailBody": "<p>Hello,</p><p>{participantName} has not been onboarded for 1 month. Please follow up or update status.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "INTERVENTION_DEVELOPMENT_PENDING_2W",
    "title": "Coach Nudge: Onboarded participant has no intervention development within 2 weeks",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl",
      "participantId"
    ],
    "inAppTitle": "Intervention Plan Pending for 2 Weeks",
    "inAppBody": "Intervention development for {participantName} is pending for 2 weeks.",
    "emailSubject": "Intervention Plan Pending for 2 Weeks",
    "emailBody": "<p>Hello,</p><p>Intervention development for {participantName} is pending for 2 weeks.</p><p><a href='{portalUrl}/participants/{participantId}/template'>Open the portal</a></p>",
    "link": "/participants/{participantId}/template"
  },
  {
    "context": "COACH_NUDGE",
    "key": "INTERVENTION_DEVELOPMENT_PENDING_1M",
    "title": "Coach Nudge: Onboarded participant has no intervention development within 1 month",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl",
      "participantId"
    ],
    "inAppTitle": "Intervention Plan Pending for 1 Month",
    "inAppBody": "Intervention development for {participantName} is pending for 1 month.",
    "emailSubject": "Intervention Plan Pending for 1 Month",
    "emailBody": "<p>Hello,</p><p>Intervention development for {participantName} is pending for 1 month.</p><p><a href='{portalUrl}/participants/{participantId}/template'>Open the portal</a></p>",
    "link": "/participants/{participantId}/template"
  },
  {
    "context": "COACH_NUDGE",
    "key": "NO_INTERVENTION_SCHEDULED_2W",
    "title": "Coach Nudge: No intervention scheduled for 2 weeks",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl",
      "participantId"
    ],
    "inAppTitle": "No Intervention Scheduled for 2 Weeks",
    "inAppBody": "No intervention has been scheduled for {participantName} for 2 weeks.",
    "emailSubject": "No Intervention Scheduled for 2 Weeks",
    "emailBody": "<p>Hello,</p><p>No intervention has been scheduled for {participantName} for 2 weeks.</p><p><a href='{portalUrl}/participants/{participantId}/template'>Open the portal</a></p>",
    "link": "/participants/{participantId}/template"
  },
  {
    "context": "COACH_NUDGE",
    "key": "NO_INTERVENTION_SCHEDULED_1M",
    "title": "Coach Nudge: No intervention scheduled for 1 month",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl",
      "participantId"
    ],
    "inAppTitle": "No Intervention Scheduled for 1 Month",
    "inAppBody": "No intervention has been scheduled for {participantName} for 1 month.",
    "emailSubject": "No Intervention Scheduled for 1 Month",
    "emailBody": "<p>Hello,</p><p>No intervention has been scheduled for {participantName} for 1 month.</p><p><a href='{portalUrl}/participants/{participantId}/template'>Open the portal</a></p>",
    "link": "/participants/{participantId}/template"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "SUPPORT_PUBLISHED_FOR_IDP_TASK",
    "title": "Coach Notification: Support provider publishes an Support",
    "status": "draft",
    "tags": [
      "idpTaskpillar",
      "portalUrl",
      "supportProviderName"
    ],
    "inAppTitle": "New Support Published",
    "inAppBody": "{supportProviderName} has published an Support linked to {idpTaskpillar}.",
    "emailSubject": "New Support Published",
    "emailBody": "<p>Hello,</p><p>{supportProviderName} has published an Support linked to {idpTaskpillar}.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "SUPPORT_COMPLETED_BY_PROVIDER",
    "title": "Coach Notification: Support provider marks an Support/service as completed",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl",
      "supportName",
      "supportProviderName"
    ],
    "inAppTitle": "Support Completed",
    "inAppBody": "{supportProviderName} has completed {supportName} for {participantName}.",
    "emailSubject": "Support Completed",
    "emailBody": "<p>Hello,</p><p>{supportProviderName} has completed {supportName} for {participantName}.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "COACH_NUDGE",
    "key": "NO_CHECK_IN_2W",
    "title": "Coach Nudge: No individual check-in for 2 weeks",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "No Check-in for 2 Weeks",
    "inAppBody": "{participantName} has not received an individual check-in for 2 weeks.",
    "emailSubject": "No Check-in for 2 Weeks",
    "emailBody": "<p>Hello,</p><p>{participantName} has not received an individual check-in for 2 weeks.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "NO_CHECK_IN_1M",
    "title": "Coach Nudge: No individual check-in for 1 month",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "No Check-in for 1 Month",
    "inAppBody": "{participantName} has not received an individual check-in for 1 month.",
    "emailSubject": "No Check-in for 1 Month",
    "emailBody": "<p>Hello,</p><p>{participantName} has not received an individual check-in for 1 month.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "PARTICIPANT_COMPLETED_ALL_INTERVENTIONS",
    "title": "Coach Notification: Participant completes all IDP interventions",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "All Interventions Completed",
    "inAppBody": "{participantName} has completed all interventions in the IDP.",
    "emailSubject": "All Interventions Completed",
    "emailBody": "<p>Hello,</p><p>{participantName} has completed all interventions in the IDP.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "PARTICIPANT_MET_GRADUATION_CRITERIA",
    "title": "Coach Notification: Participant meets Graduation criteria",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Graduation Criteria Met",
    "inAppBody": "{participantName} has met the Graduation criteria.",
    "emailSubject": "Graduation Criteria Met",
    "emailBody": "<p>Hello,</p><p>{participantName} has met the Graduation criteria.</p><p><a href='{portalUrl}/idp-progress'>Open the portal</a></p>",
    "link": "/idp-progress"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "MONTHLY_STRUGGLING_PARTICIPANTS",
    "title": "Coach Notification: Monthly update: struggling participants",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Monthly Update: Struggling Participants",
    "inAppBody": "{count} of your participants are currently struggling.",
    "emailSubject": "Monthly Update: Struggling Participants",
    "emailBody": "<p>Hello,</p><p>{count} of your participants are currently struggling.</p><p><a href='{portalUrl}/idp-progress'>Open the portal</a></p>",
    "link": "/idp-progress"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "MONTHLY_FAST_CLIMBERS",
    "title": "Coach Notification: Monthly update: fast climbers",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Monthly Update: Fast Climbers",
    "inAppBody": "{count} of your participants are progressing faster than expected.",
    "emailSubject": "Monthly Update: Fast Climbers",
    "emailBody": "<p>Hello,</p><p>{count} of your participants are progressing faster than expected.</p><p><a href='{portalUrl}/idp-progress'>Open the portal</a></p>",
    "link": "/idp-progress"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "CHECK_IN_SCHEDULED_TOMORROW",
    "title": "Coach Notification: Upcoming individual visit/check-in scheduled for next week, counting for one mon",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Upcoming Check-in",
    "inAppBody": "You have {count} participant check-in(s) scheduled tomorrow.",
    "emailSubject": "Upcoming Check-in",
    "emailBody": "<p>Hello,</p><p>You have {count} participant check-in(s) scheduled tomorrow.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "CHECK_IN_COMPLETION_NOT_RECORDED_1M",
    "title": "Coach Nudge: Scheduled visit/check-in date has passed but completion not recorded",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Check-in Completion Not Recorded",
    "inAppBody": "A check-in for {participantName} has been pending over 1 month",
    "emailSubject": "Check-in Completion Not Recorded",
    "emailBody": "<p>Hello,</p><p>A check-in for {participantName} has been pending over 1 month</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "MISSED_SCHEDULED_INTERVENTION",
    "title": "Coach Nudge: Participant missed scheduled intervention",
    "status": "published",
    "tags": [
      "interventionsessionName",
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Scheduled Intervention Missed",
    "inAppBody": "{participantName} missed {interventionsessionName}. Please follow up.",
    "emailSubject": "Scheduled Intervention Missed",
    "emailBody": "<p>Hello,</p><p>{participantName} missed {interventionsessionName}. Please follow up.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "MISSED_2_CONSECUTIVE_ACTIVITIES",
    "title": "Coach Nudge: Participant has missed 2 consecutive activities",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "2 Consecutive Activities Missed",
    "inAppBody": "{participantName} has missed 2 consecutive activities. Follow-up may be needed.",
    "emailSubject": "2 Consecutive Activities Missed",
    "emailBody": "<p>Hello,</p><p>{participantName} has missed 2 consecutive activities. Follow-up may be needed.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "PARTICIPANT_FLAGGED_HIGH_RISK",
    "title": "Coach Notification: Participant marked as high-risk / vulnerable",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "High-Risk Participant",
    "inAppBody": "{participantName} has been flagged for urgent follow-up.",
    "emailSubject": "High-Risk Participant",
    "emailBody": "<p>Hello,</p><p>{participantName} has been flagged for urgent follow-up.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "SUPERVISOR_FEEDBACK_ADDED",
    "title": "Coach Notification: Supervisor provides feedback on participant case",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Supervisor Feedback Received",
    "inAppBody": "Your supervisor has added feedback on {participantName}.",
    "emailSubject": "Supervisor Feedback Received",
    "emailBody": "<p>Hello,</p><p>Your supervisor has added feedback on {participantName}.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "CLOSE_TO_GRADUATION_CRITERIA",
    "title": "Coach Nudge: Participant is close to meeting Graduation criteria",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Close to Graduation",
    "inAppBody": "{participantName} is close to meeting Graduation criteria. Review remaining gaps.",
    "emailSubject": "Close to Graduation",
    "emailBody": "<p>Hello,</p><p>{participantName} is close to meeting Graduation criteria. Review remaining gaps.</p><p><a href='{portalUrl}/idp-progress'>Open the portal</a></p>",
    "link": "/idp-progress"
  },
  {
    "context": "COACH_NUDGE",
    "key": "ALL_INTERVENTIONS_COMPLETED_NUDGE",
    "title": "Coach Nudge: Partcipant has compelted all interventions",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "All Interventions Completed",
    "inAppBody": "{participantName} is has completed all interventions in IDP",
    "emailSubject": "All Interventions Completed",
    "emailBody": "<p>Hello,</p><p>{participantName} is has completed all interventions in IDP</p><p><a href='{portalUrl}/idp-progress'>Open the portal</a></p>",
    "link": "/idp-progress"
  },
  {
    "context": "COACH_NUDGE",
    "key": "ALL_GRADUATION_CRITERIA_MET_NUDGE",
    "title": "Coach Nudge: Particpant has met all Graduation critieria",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "All Graduation Criteria Met",
    "inAppBody": "{participantName} is has met all Graduation criteria",
    "emailSubject": "All Graduation Criteria Met",
    "emailBody": "<p>Hello,</p><p>{participantName} is has met all Graduation criteria</p><p><a href='{portalUrl}/idp-progress'>Open the portal</a></p>",
    "link": "/idp-progress"
  },
  {
    "context": "COACH_NUDGE",
    "key": "SUPPORT_FOLLOW_UP_NEEDED",
    "title": "Coach Nudge: Follow-up needed after Support/service completion",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl",
      "supportservice"
    ],
    "inAppTitle": "Support Follow-up Needed",
    "inAppBody": "{participantName} completed {supportservice}. Please record follow-up outcome.",
    "emailSubject": "Support Follow-up Needed",
    "emailBody": "<p>Hello,</p><p>{participantName} completed {supportservice}. Please record follow-up outcome.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "COACH_NUDGE",
    "key": "SUPPORT_FOLLOW_UP_NEEDED_1M",
    "title": "Coach Nudge: Follow-up needed after Support/service completion, pending for OVER ONE MONTH",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl",
      "supportservice"
    ],
    "inAppTitle": "Support Follow-up Overdue",
    "inAppBody": "{participantName} completed {supportservice} for over ONE Month Please record follow-up outcome.",
    "emailSubject": "Support Follow-up Overdue",
    "emailBody": "<p>Hello,</p><p>{participantName} completed {supportservice} for over ONE Month Please record follow-up outcome.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "COACH_NOTIFICATION",
    "key": "NEW_LEARNING_MATERIAL",
    "title": "Coach Notification: New learning/training material assigned to coach",
    "status": "draft",
    "tags": [
      "portalUrl",
      "topicpillar"
    ],
    "inAppTitle": "New Learning Material",
    "inAppBody": "New guidance material has been added for {topicpillar}.",
    "emailSubject": "New Learning Material",
    "emailBody": "<p>Hello,</p><p>New guidance material has been added for {topicpillar}.</p><p><a href='{portalUrl}/materials'>Open the portal</a></p>",
    "link": "/materials"
  },
  {
    "context": "COACH_NUDGE",
    "key": "PENDING_CHECK_INS_THIS_WEEK",
    "title": "Coach Nudge: Coach has Individual Check-ins this , counting from the last time somebody had a",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Check-ins Due This Week",
    "inAppBody": "You have {count} pending individual check-ins due this week.",
    "emailSubject": "Check-ins Due This Week",
    "emailBody": "<p>Hello,</p><p>You have {count} pending individual check-ins due this week.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "NO_GRADUATION_PROGRESS_1M",
    "title": "Coach Nudge: Participant has not progressed in any Graduation indicator for a month",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "No Graduation Progress for 1 Month",
    "inAppBody": "{participantName} has shown no progress across Graduation indicators this month.",
    "emailSubject": "No Graduation Progress for 1 Month",
    "emailBody": "<p>Hello,</p><p>{participantName} has shown no progress across Graduation indicators this month.</p><p><a href='{portalUrl}/idp-progress'>Open the portal</a></p>",
    "link": "/idp-progress"
  },
  {
    "context": "COACH_NUDGE",
    "key": "MIDLINE_READY",
    "title": "Coach Nudge: Nudge coach after 12 months for each partcipant for midline",
    "status": "published",
    "tags": [
      "nameOfPartcipant",
      "portalUrl"
    ],
    "inAppTitle": "Midline Assessment Due",
    "inAppBody": "{nameOfPartcipant} is ready for midline",
    "emailSubject": "Midline Assessment Due",
    "emailBody": "<p>Hello,</p><p>{nameOfPartcipant} is ready for midline</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "MIDLINE_PENDING_1M",
    "title": "Coach Nudge: Nudge coach after 1 months for each partcipant is due for midline",
    "status": "published",
    "tags": [
      "nameOfPartcipant",
      "portalUrl"
    ],
    "inAppTitle": "Midline Pending for 1 Month",
    "inAppBody": "{nameOfPartcipant} has pending midline for 1 month",
    "emailSubject": "Midline Pending for 1 Month",
    "emailBody": "<p>Hello,</p><p>{nameOfPartcipant} has pending midline for 1 month</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "MIDLINE_PENDING_2M",
    "title": "Coach Nudge: Nudge coach after 2 months for each partcipant is due for midline",
    "status": "published",
    "tags": [
      "nameOfPartcipant",
      "portalUrl"
    ],
    "inAppTitle": "Midline Pending for 2 Months",
    "inAppBody": "{nameOfPartcipant} has pending midline for 2 month",
    "emailSubject": "Midline Pending for 2 Months",
    "emailBody": "<p>Hello,</p><p>{nameOfPartcipant} has pending midline for 2 month</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "COACH_NUDGE",
    "key": "MIDLINE_PENDING_3M_PLUS",
    "title": "Coach Nudge: Nudge coach for each partcipant is due for midline for over 2 months",
    "status": "published",
    "tags": [
      "nameOfPartcipant",
      "portalUrl"
    ],
    "inAppTitle": "Midline Pending for Over 2 Months",
    "inAppBody": "{nameOfPartcipant} has pending midline for OVER 3 months",
    "emailSubject": "Midline Pending for Over 2 Months",
    "emailBody": "<p>Hello,</p><p>{nameOfPartcipant} has pending midline for OVER 3 months</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "COACH_MONTHLY_UPDATE_SUBMITTED",
    "title": "Supervisor Notification: Coach completes monthly update",
    "status": "draft",
    "tags": [
      "coachName",
      "portalUrl"
    ],
    "inAppTitle": "Coach Monthly Update Submitted",
    "inAppBody": "{coachName} has submitted monthly updates for their caseload.",
    "emailSubject": "Coach Monthly Update Submitted",
    "emailBody": "<p>Hello,</p><p>{coachName} has submitted monthly updates for their caseload.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NUDGE",
    "key": "COACH_PARTICIPANTS_NOT_ONBOARDED_2W",
    "title": "Supervisor Nudge: Coach has not contacted assigned participants for 2 weeks",
    "status": "published",
    "tags": [
      "coachName",
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Participants Not Onboarded for 2 Weeks",
    "inAppBody": "{coachName} has {count} participant(s) not onboarded for 2 weeks.",
    "emailSubject": "Participants Not Onboarded for 2 Weeks",
    "emailBody": "<p>Hello,</p><p>{coachName} has {count} participant(s) not onboarded for 2 weeks.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NUDGE",
    "key": "COACH_PARTICIPANTS_NOT_ONBOARDED_1M",
    "title": "Supervisor Nudge: Coach has participants not onboarded for 1 month",
    "status": "published",
    "tags": [
      "coachName",
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Participants Not Onboarded for 1 Month",
    "inAppBody": "{coachName} has {count} participant(s) not onboarded for 1 month.",
    "emailSubject": "Participants Not Onboarded for 1 Month",
    "emailBody": "<p>Hello,</p><p>{coachName} has {count} participant(s) not onboarded for 1 month.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NUDGE",
    "key": "COACH_OVERDUE_CHECK_INS",
    "title": "Supervisor Nudge: Coach has overdue check-ins",
    "status": "published",
    "tags": [
      "coachName",
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Overdue Coach Check-ins",
    "inAppBody": "{coachName} has {count} overdue participant check-in(s).",
    "emailSubject": "Overdue Coach Check-ins",
    "emailBody": "<p>Hello,</p><p>{coachName} has {count} overdue participant check-in(s).</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "PARTICIPANT_STRUGGLING",
    "title": "Supervisor Notification: Participant flagged as struggling",
    "status": "published",
    "tags": [
      "coachName",
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Participant Struggling",
    "inAppBody": "{participantName} under {coachName} has been flagged as struggling.",
    "emailSubject": "Participant Struggling",
    "emailBody": "<p>Hello,</p><p>{participantName} under {coachName} has been flagged as struggling.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "PARTICIPANT_FAST_CLIMBER",
    "title": "Supervisor Notification: Participant becomes fast climber",
    "status": "published",
    "tags": [
      "coachName",
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "New Fast Climber",
    "inAppBody": "{participantName} under {coachName} is progressing faster than expected.",
    "emailSubject": "New Fast Climber",
    "emailBody": "<p>Hello,</p><p>{participantName} under {coachName} is progressing faster than expected.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NUDGE",
    "key": "IDP_APPROVAL_PENDING_2W",
    "title": "Supervisor Nudge: Intervention plan pending approval for more than 2 weeks",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Intervention Plan Approval Pending",
    "inAppBody": "{count} intervention plan(s) have been pending your approval for more than 2 weeks.",
    "emailSubject": "Intervention Plan Approval Pending",
    "emailBody": "<p>Hello,</p><p>{count} intervention plan(s) have been pending your approval for more than 2 weeks.</p><p><a href='{portalUrl}/review-requests'>Open the portal</a></p>",
    "link": "/review-requests"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "COACH_ESCALATION_REQUESTED",
    "title": "Supervisor Notification: Coach requests support/escalation",
    "status": "draft",
    "tags": [
      "coachName",
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Coach Escalation Requested",
    "inAppBody": "{coachName} has requested support for {participantName}.",
    "emailSubject": "Coach Escalation Requested",
    "emailBody": "<p>Hello,</p><p>{coachName} has requested support for {participantName}.</p><p><a href='{portalUrl}/review-requests'>Open the portal</a></p>",
    "link": "/review-requests"
  },
  {
    "context": "SUPERVISOR_NUDGE",
    "key": "COACH_MULTIPLE_STRUGGLING",
    "title": "Supervisor Nudge: Multiple participants under one coach are struggling",
    "status": "draft",
    "tags": [
      "coachName",
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Multiple Participants Struggling",
    "inAppBody": "{count} participants under {coachName} are currently struggling.",
    "emailSubject": "Multiple Participants Struggling",
    "emailBody": "<p>Hello,</p><p>{count} participants under {coachName} are currently struggling.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "SUPPORT_PUBLISHED",
    "title": "Supervisor Notification: New Support published by provider",
    "status": "draft",
    "tags": [
      "portalUrl",
      "supportProviderName"
    ],
    "inAppTitle": "New Support Published",
    "inAppBody": "{supportProviderName} has published a new Support.",
    "emailSubject": "New Support Published",
    "emailBody": "<p>Hello,</p><p>{supportProviderName} has published a new Support.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "SUPPORT_COMPLETION_SUBMITTED",
    "title": "Supervisor Notification: Support completion submitted by provider",
    "status": "draft",
    "tags": [
      "portalUrl",
      "supportName",
      "supportProviderName"
    ],
    "inAppTitle": "Support Completion Submitted",
    "inAppBody": "{supportProviderName} has marked {supportName} as completed.",
    "emailSubject": "Support Completion Submitted",
    "emailBody": "<p>Hello,</p><p>{supportProviderName} has marked {supportName} as completed.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "SUPERVISOR_NUDGE",
    "key": "SUPPORT_LOW_UPTAKE",
    "title": "Supervisor Nudge: Provider Support has low uptake",
    "status": "draft",
    "tags": [
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Low Support Uptake",
    "inAppBody": "{supportName} has low participant uptake.",
    "emailSubject": "Low Support Uptake",
    "emailBody": "<p>Hello,</p><p>{supportName} has low participant uptake.</p><p><a href='{portalUrl}/support-provider-dashboard'>Open the portal</a></p>",
    "link": "/support-provider-dashboard"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "COACH_ASSIGNED_TO_SUPERVISOR",
    "title": "Supervisor Notification: Admin assigns new coach to supervisor",
    "status": "published",
    "tags": [
      "coachName",
      "portalUrl"
    ],
    "inAppTitle": "Coach Assigned",
    "inAppBody": "{coachName} has been assigned to you.",
    "emailSubject": "Coach Assigned",
    "emailBody": "<p>Hello,</p><p>{coachName} has been assigned to you.</p><p><a href='{portalUrl}/assign-users'>Open the portal</a></p>",
    "link": "/assign-users"
  },
  {
    "context": "SUPERVISOR_NUDGE",
    "key": "COACH_NOT_LOGGED_IN_5D",
    "title": "Supervisor Nudge: Coach has not logged in recently for the past 5 days",
    "status": "draft",
    "tags": [
      "coachName",
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Coach Not Logged In",
    "inAppBody": "{coachName} has not logged into the system for {count} days.",
    "emailSubject": "Coach Not Logged In",
    "emailBody": "<p>Hello,</p><p>{coachName} has not logged into the system for {count} days.</p><p><a href='{portalUrl}/dashboard'>Open the portal</a></p>",
    "link": "/dashboard"
  },
  {
    "context": "SUPERVISOR_NOTIFICATION",
    "key": "DROPOUT_RATE_HIGH",
    "title": "Supervisor Notification: High dropout/inactive rate detected",
    "status": "published",
    "tags": [
      "portalUrl"
    ],
    "inAppTitle": "High Dropout Rate",
    "inAppBody": "Participant dropout/inactive rate is increasing.",
    "emailSubject": "High Dropout Rate",
    "emailBody": "<p>Hello,</p><p>Participant dropout/inactive rate is increasing.</p><p><a href='{portalUrl}/admin-dashboard'>Open the portal</a></p>",
    "link": "/admin-dashboard"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "PARTICIPANT_IMPORT_ERRORS",
    "title": "Admin Notification: Participant upload/import has errors",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Participant Import Errors",
    "inAppBody": "{count} participant records could not be uploaded due to errors.",
    "emailSubject": "Participant Import Errors",
    "emailBody": "<p>Hello,</p><p>{count} participant records could not be uploaded due to errors.</p><p><a href='{portalUrl}/audit-log'>Open the portal</a></p>",
    "link": "/audit-log"
  },
  {
    "context": "ADMIN_NUDGE",
    "key": "PARTICIPANTS_UNASSIGNED",
    "title": "Admin Nudge: Participants not assigned to coaches",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Unassigned Participants",
    "inAppBody": "{count} participant(s) are not yet assigned to a coach.",
    "emailSubject": "Unassigned Participants",
    "emailBody": "<p>Hello,</p><p>{count} participant(s) are not yet assigned to a coach.</p><p><a href='{portalUrl}/assign-users'>Open the portal</a></p>",
    "link": "/assign-users"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "PARTICIPANTS_UNASSIGNED_1W",
    "title": "Admin Notification: Participants remain unassigned for more than 1 week",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Participants Unassigned for Over 1 Week",
    "inAppBody": "{count} participant(s) have been unassigned for more than 1 week.",
    "emailSubject": "Participants Unassigned for Over 1 Week",
    "emailBody": "<p>Hello,</p><p>{count} participant(s) have been unassigned for more than 1 week.</p><p><a href='{portalUrl}/assign-users'>Open the portal</a></p>",
    "link": "/assign-users"
  },
  {
    "context": "ADMIN_NUDGE",
    "key": "COACHES_WITHOUT_PARTICIPANTS",
    "title": "Admin Nudge: Coaches without assigned participants",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Coaches Without Participants",
    "inAppBody": "{count} coach(es) currently have no assigned participants.",
    "emailSubject": "Coaches Without Participants",
    "emailBody": "<p>Hello,</p><p>{count} coach(es) currently have no assigned participants.</p><p><a href='{portalUrl}/assign-users'>Open the portal</a></p>",
    "link": "/assign-users"
  },
  {
    "context": "ADMIN_NUDGE",
    "key": "SUPERVISORS_WITHOUT_COACHES",
    "title": "Admin Nudge: Supervisors without assigned coaches",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Supervisors Without Coaches",
    "inAppBody": "{count} supervisor(s) currently have no assigned coaches.",
    "emailSubject": "Supervisors Without Coaches",
    "emailBody": "<p>Hello,</p><p>{count} supervisor(s) currently have no assigned coaches.</p><p><a href='{portalUrl}/assign-users'>Open the portal</a></p>",
    "link": "/assign-users"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "COACH_CASELOAD_EXCEEDED",
    "title": "Admin Notification: Coach caseload exceeds defined threshold",
    "status": "published",
    "tags": [
      "coachName",
      "portalUrl"
    ],
    "inAppTitle": "Coach Caseload Exceeded",
    "inAppBody": "{coachName} has exceeded the recommended caseload limit.",
    "emailSubject": "Coach Caseload Exceeded",
    "emailBody": "<p>Hello,</p><p>{coachName} has exceeded the recommended caseload limit.</p><p><a href='{portalUrl}/assign-users'>Open the portal</a></p>",
    "link": "/assign-users"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "OVERDUE_TASKS_HIGH",
    "title": "Admin Notification: System-wide overdue tasks are high",
    "status": "draft",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "High Number of Overdue Tasks",
    "inAppBody": "There are {count} overdue tasks across the programme.",
    "emailSubject": "High Number of Overdue Tasks",
    "emailBody": "<p>Hello,</p><p>There are {count} overdue tasks across the programme.</p><p><a href='{portalUrl}/admin-dashboard'>Open the portal</a></p>",
    "link": "/admin-dashboard"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "DUPLICATE_PARTICIPANTS",
    "title": "Admin Notification: Duplicate participant records detected",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Duplicate Participant Records",
    "inAppBody": "Possible duplicate records detected for {count} participant(s).",
    "emailSubject": "Duplicate Participant Records",
    "emailBody": "<p>Hello,</p><p>Possible duplicate records detected for {count} participant(s).</p><p><a href='{portalUrl}/audit-log'>Open the portal</a></p>",
    "link": "/audit-log"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "PROVIDER_ACCOUNT_CREATED",
    "title": "Admin Notification: New Support provider account created",
    "status": "published",
    "tags": [
      "portalUrl",
      "providerName"
    ],
    "inAppTitle": "New Support Provider Account",
    "inAppBody": "A new Support provider account has been created for {providerName}.",
    "emailSubject": "New Support Provider Account",
    "emailBody": "<p>Hello,</p><p>A new Support provider account has been created for {providerName}.</p><p><a href='{portalUrl}/opportunities'>Open the portal</a></p>",
    "link": "/opportunities"
  },
  {
    "context": "ADMIN_NUDGE",
    "key": "SUPPORT_APPROVAL_PENDING_1W",
    "title": "Admin Nudge: Support pending approval for more than 1 week",
    "status": "draft",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Support Approval Pending",
    "inAppBody": "{count} Support submission(s) have been pending approval for more than 1 week.",
    "emailSubject": "Support Approval Pending",
    "emailBody": "<p>Hello,</p><p>{count} Support submission(s) have been pending approval for more than 1 week.</p><p><a href='{portalUrl}/review-requests'>Open the portal</a></p>",
    "link": "/review-requests"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "PROVIDER_INACTIVE_1M",
    "title": "Admin Notification: Support provider inactive for a defined period (One month)",
    "status": "published",
    "tags": [
      "count",
      "portalUrl",
      "providerName"
    ],
    "inAppTitle": "Support Provider Inactive",
    "inAppBody": "{providerName} has not posted or updated any Support for {count} days.",
    "emailSubject": "Support Provider Inactive",
    "emailBody": "<p>Hello,</p><p>{providerName} has not posted or updated any Support for {count} days.</p><p><a href='{portalUrl}/support-provider-dashboard'>Open the portal</a></p>",
    "link": "/support-provider-dashboard"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "CONFIGURATION_UPDATED",
    "title": "Admin Notification: System configuration updated",
    "status": "draft",
    "tags": [
      "portalUrl"
    ],
    "inAppTitle": "Configuration Updated",
    "inAppBody": "Programme configuration has been updated successfully.",
    "emailSubject": "Configuration Updated",
    "emailBody": "<p>Hello,</p><p>Programme configuration has been updated successfully.</p><p><a href='{portalUrl}/admin-dashboard'>Open the portal</a></p>",
    "link": "/admin-dashboard"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "INTEGRATION_SYNC_FAILED",
    "title": "Admin Notification: Failed integration / sync issue",
    "status": "published",
    "tags": [
      "portalUrl",
      "systemName"
    ],
    "inAppTitle": "Integration Sync Failed",
    "inAppBody": "Data sync with {systemName} failed. Please review.",
    "emailSubject": "Integration Sync Failed",
    "emailBody": "<p>Hello,</p><p>Data sync with {systemName} failed. Please review.</p><p><a href='{portalUrl}/audit-log'>Open the portal</a></p>",
    "link": "/audit-log"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "LOGIN_ACCESS_ISSUES",
    "title": "Admin Notification: User login/access issue detected",
    "status": "published",
    "tags": [
      "count",
      "portalUrl"
    ],
    "inAppTitle": "Login or Access Issue",
    "inAppBody": "{count} user(s) have failed login attempts or access issues.",
    "emailSubject": "Login or Access Issue",
    "emailBody": "<p>Hello,</p><p>{count} user(s) have failed login attempts or access issues.</p><p><a href='{portalUrl}/admin-dashboard'>Open the portal</a></p>",
    "link": "/admin-dashboard"
  },
  {
    "context": "ADMIN_NOTIFICATION",
    "key": "SCHEDULED_REPORT_DUE",
    "title": "Admin Notification: Scheduled system report due",
    "status": "published",
    "tags": [
      "date",
      "portalUrl"
    ],
    "inAppTitle": "Scheduled Report Due",
    "inAppBody": "Scheduled programme report is due on {date}.",
    "emailSubject": "Scheduled Report Due",
    "emailBody": "<p>Hello,</p><p>Scheduled programme report is due on {date}.</p><p><a href='{portalUrl}/participants-report'>Open the portal</a></p>",
    "link": "/participants-report"
  },
  {
    "context": "ADMIN_NUDGE",
    "key": "FORM_TEMPLATE_ADDED",
    "title": "Admin Nudge: New form/template added",
    "status": "published",
    "tags": [
      "portalUrl"
    ],
    "inAppTitle": "New Form Template",
    "inAppBody": "A new form/template has been added to the programme workflow.",
    "emailSubject": "New Form Template",
    "emailBody": "<p>Hello,</p><p>A new form/template has been added to the programme workflow.</p><p><a href='{portalUrl}/template-management'>Open the portal</a></p>",
    "link": "/template-management"
  },
  {
    "context": "ADMIN_NUDGE",
    "key": "FORM_TEMPLATE_UNASSIGNED",
    "title": "Admin Nudge: Form/template has not been assigned to users",
    "status": "published",
    "tags": [
      "formName",
      "portalUrl"
    ],
    "inAppTitle": "Form Template Not Assigned",
    "inAppBody": "{formName} has been created but not yet assigned.",
    "emailSubject": "Form Template Not Assigned",
    "emailBody": "<p>Hello,</p><p>{formName} has been created but not yet assigned.</p><p><a href='{portalUrl}/template-management'>Open the portal</a></p>",
    "link": "/template-management"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "PROVIDER_ACCOUNT_APPROVED",
    "title": "Service Provider Notification: Programme approves provider account",
    "status": "published",
    "tags": [
      "portalUrl"
    ],
    "inAppTitle": "Account Approved",
    "inAppBody": "Your account has been approved.",
    "emailSubject": "Account Approved",
    "emailBody": "<p>Hello,</p><p>Your account has been approved.</p><p><a href='{portalUrl}/profile'>Open the portal</a></p>",
    "link": "/profile"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "PROVIDER_ACCOUNT_REJECTED",
    "title": "Service Provider Notification: Programme rejects provider account",
    "status": "published",
    "tags": [
      "portalUrl"
    ],
    "inAppTitle": "Account Rejected",
    "inAppBody": "Your account registration requires revision.",
    "emailSubject": "Account Rejected",
    "emailBody": "<p>Hello,</p><p>Your account registration requires revision.</p><p><a href='{portalUrl}/profile'>Open the portal</a></p>",
    "link": "/profile"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "SUPPORT_APPROVED",
    "title": "Service Provider Notification: Supervisor approves submitted Support",
    "status": "draft",
    "tags": [
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Support Approved",
    "inAppBody": "Your Support {supportName} has been approved and published.",
    "emailSubject": "Support Approved",
    "emailBody": "<p>Hello,</p><p>Your Support {supportName} has been approved and published.</p><p><a href='{portalUrl}/opportunities'>Open the portal</a></p>",
    "link": "/opportunities"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "SUPPORT_REVISION_REQUESTED",
    "title": "Service Provider Notification: Admin sends Support back for revision",
    "status": "draft",
    "tags": [
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Support Revision Requested",
    "inAppBody": "Your Support {supportName} requires revision before publication.",
    "emailSubject": "Support Revision Requested",
    "emailBody": "<p>Hello,</p><p>Your Support {supportName} requires revision before publication.</p><p><a href='{portalUrl}/opportunities'>Open the portal</a></p>",
    "link": "/opportunities"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "SERVICE_SESSION_UPCOMING",
    "title": "Service Provider Notification: Upcoming service/session delivery",
    "status": "published",
    "tags": [
      "datetime",
      "portalUrl",
      "supportserviceName"
    ],
    "inAppTitle": "Upcoming Session",
    "inAppBody": "You have {supportserviceName} scheduled on {datetime}.",
    "emailSubject": "Upcoming Session",
    "emailBody": "<p>Hello,</p><p>You have {supportserviceName} scheduled on {datetime}.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NUDGE",
    "key": "SERVICE_SESSION_NOT_COMPLETED",
    "title": "Service Provider Nudge: Scheduled service/session not marked completed",
    "status": "published",
    "tags": [
      "portalUrl",
      "supportserviceName"
    ],
    "inAppTitle": "Session Not Marked Completed",
    "inAppBody": "{supportserviceName} has passed but has not been marked as completed.",
    "emailSubject": "Session Not Marked Completed",
    "emailBody": "<p>Hello,</p><p>{supportserviceName} has passed but has not been marked as completed.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NUDGE",
    "key": "SERVICE_COMPLETION_OVERDUE_1W",
    "title": "Service Provider Nudge: Request completion overdue for more than 1 week",
    "status": "published",
    "tags": [
      "portalUrl",
      "supportserviceName"
    ],
    "inAppTitle": "Request Completion Overdue",
    "inAppBody": "{supportserviceName} is overdue for completion update.",
    "emailSubject": "Request Completion Overdue",
    "emailBody": "<p>Hello,</p><p>{supportserviceName} is overdue for completion update.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "PARTICIPANTS_REFERRED",
    "title": "Service Provider Notification: Participants assigned/referred to Support",
    "status": "published",
    "tags": [
      "count",
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Participants Referred",
    "inAppBody": "{count} participant(s) have been referred to {supportName}.",
    "emailSubject": "Participants Referred",
    "emailBody": "<p>Hello,</p><p>{count} participant(s) have been referred to {supportName}.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "PARTICIPANT_ADDED_TO_SUPPORT",
    "title": "Service Provider Notification: New participant added to published Support",
    "status": "published",
    "tags": [
      "participantName",
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Participant Added to Support",
    "inAppBody": "{participantName} has been added to {supportName}.",
    "emailSubject": "Participant Added to Support",
    "emailBody": "<p>Hello,</p><p>{participantName} has been added to {supportName}.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NUDGE",
    "key": "ATTENDANCE_NOT_UPDATED",
    "title": "Service Provider Nudge: Referred participant attendance not updated",
    "status": "draft",
    "tags": [
      "participantName",
      "portalUrl"
    ],
    "inAppTitle": "Attendance Not Updated",
    "inAppBody": "Attendance for {participantName} has not been updated.",
    "emailSubject": "Attendance Not Updated",
    "emailBody": "<p>Hello,</p><p>Attendance for {participantName} has not been updated.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "FEEDBACK_RECEIVED",
    "title": "Service Provider Notification: Supervisor/Admin provides feedback",
    "status": "draft",
    "tags": [
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Feedback Received",
    "inAppBody": "You have received feedback on {supportName}.",
    "emailSubject": "Feedback Received",
    "emailBody": "<p>Hello,</p><p>You have received feedback on {supportName}.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "SUPPORT_CAPACITY_REACHED",
    "title": "Service Provider Notification: Support provider has reached participant capacity for a partciular support",
    "status": "published",
    "tags": [
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Support Capacity Reached",
    "inAppBody": "{supportName} has reached its participant capacity.",
    "emailSubject": "Support Capacity Reached",
    "emailBody": "<p>Hello,</p><p>{supportName} has reached its participant capacity.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "MULTIPLE_ABSENT",
    "title": "Service Provider Notification: Multiple participants marked as absent/no-show",
    "status": "published",
    "tags": [
      "portalUrl",
      "supportName"
    ],
    "inAppTitle": "Multiple Participants Absent",
    "inAppBody": "Multiple participants were marked absent for {supportName}. Please review.",
    "emailSubject": "Multiple Participants Absent",
    "emailBody": "<p>Hello,</p><p>Multiple participants were marked absent for {supportName}. Please review.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  },
  {
    "context": "PROVIDER_NOTIFICATION",
    "key": "SUPPORT_CLOSED",
    "title": "Service Provider Notification: Support closed",
    "status": "published",
    "tags": [
      "portalUrl",
      "supportName",
      "sessionId"
    ],
    "inAppTitle": "Support Closed",
    "inAppBody": "{supportName} has been closed.",
    "emailSubject": "Support Closed",
    "emailBody": "<p>Hello,</p><p>{supportName} has been closed.</p><p><a href='{portalUrl}/sessions-support/{sessionId}'>Open the portal</a></p>",
    "link": "/sessions-support/{sessionId}"
  },
  {
    "context": "PROVIDER_NUDGE",
    "key": "DRAFT_SUPPORT_NOT_SUBMITTED",
    "title": "Service Provider Nudge: Draft Support not submitted",
    "status": "published",
    "tags": [
      "portalUrl"
    ],
    "inAppTitle": "Draft Support Not Submitted",
    "inAppBody": "You have a draft Support that has not been submitted.",
    "emailSubject": "Draft Support Not Submitted",
    "emailBody": "<p>Hello,</p><p>You have a draft Support that has not been submitted.</p><p><a href='{portalUrl}/sessions-support'>Open the portal</a></p>",
    "link": "/sessions-support"
  }
];

/**
 * Wrapped around every email of a tenant when it is sent. Stored once per tenant so that the logo or the
 * disclaimer can be changed in the database without touching the message templates.
 */
export const EMAIL_LAYOUT_CONTEXT = "EMAIL_LAYOUT";

export const EMAIL_LAYOUTS = [
  {
    key: "brac_header",
    title: "BRAC email header",
    body: "<div style='margin:auto;width:100%;max-width:650px;'><p style='text-align:center'><img class='img_path' style='width:200px; max-width:100%; height:auto;' alt='BRAC GBL' src='https://www.gbl.finmark.org.za/assets/images/logo.f4a35773.png'></p><div style='text-align:left;'>",
  },
  {
    key: "brac_footer",
    title: "BRAC email footer",
    body: "</div>\n<div style='margin-top:20px;color:#b13e33;text-align:left'>\n    <div>Note: Do not reply to this email. This email is sent from an unattended mailbox. Replies will not be read.</div>\n</div>\n</div>",
  },
];
