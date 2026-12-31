import { WEBAPP_URL } from "@calcom/lib/constants";

import { CallToAction, Separator, CallToActionTable, BookingConfirmationForm } from "../components";
import { OrganizerScheduledEmail } from "./OrganizerScheduledEmail";

export const OrganizerRequestEmailV2 = (props: React.ComponentProps<typeof OrganizerScheduledEmail>) => {
  const { uid } = props.calEvent;
  const userId = props.calEvent.organizer.id;
  const token = props.calEvent.oneTimePassword;
  //TODO: We should switch to using org domain if available
  const actionHref = `${WEBAPP_URL}/api/verify-booking-token/?token=${token}&userId=${userId}&bookingUid=${uid}`;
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
        <BookingConfirmationForm action={`${actionHref}&action=reject`}>
          <CallToActionTable>
            <CallToAction
              label={props.calEvent.organizer.language.translate("confirm")}
              href={`${actionHref}&action=accept`}
              startIconName="confirmIcon"
            />
            <Separator />
            <CallToAction
              label={props.calEvent.organizer.language.translate("reject")}
              // href={`${actionHref}&action=reject`}
              startIconName="rejectIcon"
              secondary
            />
          </CallToActionTable>
        </BookingConfirmationForm>
      }
      {...props}
    />
  );
};
