export const challengerFilms = [
  {
    id: "E--NWILp_nw",
    title: "Don’t let your banking become a tragedy",
    context: "HSBC Canada · Challenger strategy",
    strategy: "Make a product benefit memorable: turn the frustration of idle minimum balances into an unexpected, tangible reason to consider switching banks.",
  },
  {
    id: "npL8TevDrv4",
    title: "The World’s Largest Welcome Mat",
    context: "HSBC Canada · Challenger strategy",
    strategy: "Turn a brand promise into a visible action: welcome newcomers as they arrive in Canada, making belonging tangible at a moment that\u00a0matters.",
  },
  {
    id: "LX-UL1Bl6QU",
    title: "Meet 1on26",
    context: "HSBC Canada · Challenger strategy",
    strategy: "Demonstrate the advantage: bring investment expertise from 26 countries into a customer conversation, making the value of a global network\u00a0tangible.",
  },
] as const;

export const enterpriseFilms = [
  {
    id: "5uV9dMYaNcc",
    title: "Crochet",
    context: "RBC · Enterprise reinvention",
    strategy: "Give a product partnership a meaningful role in the brand story: connect the iPad offer with everyday creativity and the possibilities budgeting can enable.",
  },
] as const;

export function resetOnStoryClose(
  story: Pick<HTMLDetailsElement, "open" | "addEventListener" | "removeEventListener">,
  reset: () => void,
) {
  const onToggle = () => {
    if (!story.open) reset();
  };
  story.addEventListener("toggle", onToggle);
  return () => story.removeEventListener("toggle", onToggle);
}
