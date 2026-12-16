/** Speaks an English sentence aloud with the browser's built-in voice. Returns false when unsupported. */
export function speakEnglish(text: string, onDone: () => void): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.85;
  const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith("en"));
  if (voice) utterance.voice = voice;
  utterance.onend = onDone;
  utterance.onerror = onDone;
  synth.speak(utterance);
  return true;
}
