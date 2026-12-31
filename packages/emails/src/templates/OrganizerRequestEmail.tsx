import { WEBAPP_URL } from "@calcom/lib/constants";
import { symmetricEncrypt } from "@calcom/lib/crypto";

import { CallToAction, Separator, CallToActionTable } from "../components";
import { OrganizerScheduledEmail } from "./OrganizerScheduledEmail";

export const OrganizerRequestEmail = (props: React.ComponentProps<typeof OrganizerScheduledEmail>) => {
  const seedData = {
    bookingUid: props.calEvent.uid,
    userId: props.calEvent.organizer.id,
    platformClientId: props.calEvent.platformClientId,
    platformRescheduleUrl: props.calEvent.platformRescheduleUrl,
    platformCancelUrl: props.calEvent.platformCancelUrl,
    platformBookingUrl: props.calEvent.platformBookingUrl,
  };
  const token = symmetricEncrypt(JSON.stringify(seedData), process.env.CALENDSO_ENCRYPTION_KEY || "");
  //TODO: We should switch to using org domain if available
  const actionHref = `${WEBAPP_URL}/api/link/?token=${encodeURIComponent(token)}`;
  let title = props.calEvent.recurringEvent?.count
    ? "event_awaiting_approval_recurring"
    : "event_awaiting_approval";
  // `props.title`, when given, replaces this through the spread below
  if (props.calEvent.isRescheduleOfConfirmedBooking) title = "reschedule_confirmed_booking_awaiting_approval";
  return (
    <OrganizerScheduledEmail
      title={title}
      subtitle={
        <>
          {props.calEvent.organizer.language.translate(
            props.calEvent.isRescheduleOfConfirmedBooking
              ? "reschedule_confirmed_booking_subtitle"
              : "someone_requested_an_event"
          )}
        </>
      }
      headerType="calendarCircle"
      subject="event_awaiting_approval_subject"
      callToAction={
        <CallToActionTable>
          <CallToAction
            label={props.calEvent.organizer.language.translate("confirm")}
            href={`${actionHref}&action=accept`}
            startIconName="confirmIcon"
          />
          <Separator />
          <CallToAction
            label={props.calEvent.organizer.language.translate("reject")}
            href={`${actionHref}&action=reject`}
            startIconName="rejectIcon"
            secondary
          />
        </CallToActionTable>
      }
      {...props}
    />
  );
};
