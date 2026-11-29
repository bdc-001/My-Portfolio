import { CONTACT } from "../constants";

const mailto = (subject, body) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Blank pitch template for readers who would rather write the email themselves. */
export const PITCH_MAILTO = mailto(
  "Contributor pitch: <your working title>",
  [
    "Hi Arsalaan,",
    "",
    "I'd like to write for Keep Hustling.",
    "",
    "Working title:",
    "The idea in one line:",
    "Why I'm the one to write it:",
    "A link to something I've written (optional):",
    "",
    "Thanks,",
    "",
  ].join("\n")
);

export const pitchBody = ({ name, title, angle, why, link }) =>
  [
    "Hi Arsalaan,",
    "",
    "I'd like to write for Keep Hustling.",
    "",
    `Working title: ${title.trim()}`,
    "",
    `The idea in one line: ${angle.trim()}`,
    "",
    `Why I'm the one to write it: ${why.trim() || "-"}`,
    "",
    `Something I've written: ${link.trim() || "-"}`,
    "",
    "Thanks,",
    name.trim(),
  ].join("\n");

export const pitchMailto = (pitch) => mailto(`Contributor pitch: ${pitch.title.trim()}`, pitchBody(pitch));
