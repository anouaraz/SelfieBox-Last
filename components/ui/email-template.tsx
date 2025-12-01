import * as React from "react";

enum EventType {
  Birthday = "Birthday",
  Wedding = "Wedding",
  Conference = "Conference",
  Other = "Other",
}

interface EmailTemplateProps {
  firstName: string;
  lastName: string;
  email: string;
  eventDate: Date; // Keep as Date object
  eventType: EventType;
  PhoneNumber: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  firstName,
  lastName,

}) => (
  <div>
    <h1>Salut, {firstName}!</h1>
    <p>
      Salut {firstName} {lastName}, Notre Team va vous contacter le plus tót possible.
    </p>

  </div>
);



export const EmailTemplate2: React.FC<Readonly<EmailTemplateProps>> = ({
  firstName,
  lastName,
  email,
  eventDate,
  eventType,
  PhoneNumber,
}) => (
  <div>
    <h1>Salut Admin, Nouveau Client!</h1>
    <p>
      Prénom:{firstName},
    </p>
    <p>
      Nom:{lastName},
    </p>
    <p>Email: {email}</p>
    <p>Date d&apos;Evénement: {eventDate.toDateString()}</p> {/* Use toDateString() for display */}
    <p>type d&apos;Evénement: {eventType}</p>
    <p>Numero de Tel: {PhoneNumber}</p>
  </div>
);
