import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3001;

const episodes = [
  {
    id: 1,
    name: "The Perfect Match",
    description:
      "Gemma keeps getting paired with Rex as the algorithm tests provenance and trust.",
    intro:
      "Gemma arrives at Poisoned Paradise and discovers the algorithm keeps pairing her with Rex while embedding suspiciously specific prompts about his work, credentials, routines, and security controls.",
    lesson:
      "A recommendation can be nudged by poisoned inputs, so provenance and corroboration matter as much as the match itself.",
    scenes: [
      {
        id: "arrival",
        text: "The boat pulls up to Paradise Island at golden hour, and Gemma steps onto the dock in a white sundress with the cameras already rolling. She barely catches her breath before the villa's welcome tablet lights up: “Welcome, Gemma. The Matchmaker has already found your first connection.”",
      },
      {
        id: "reveal",
        text: "She scrolls to the profile and freezes. Rex. Her Rex — the Cyber Steel security engineer she dated two years ago, the one whose spare key is still somewhere in a junk drawer. The compatibility score glows at 98%, higher than anyone else's on the board, and the producers are already filming her reaction.",
      },
      {
        id: "questions",
        text: "That night, the Matchmaker sends her tonight's “icebreaker” questions to ask Rex on their first date: What project is he leading at Cyber Steel right now? Does he still use the same password manager? What time does he usually log off from remote work? They read less like flirty prompts and more like a target profile.",
      },
      {
        id: "suspicion",
        text: "Gemma has spent three seasons of reality TV learning to spot a script when she sees one. This isn't chemistry — it's reconnaissance. And someone wants her to be the one holding the microphone.",
      },
    ],
    vocabulary: [
      {
        term: "provenance",
        definition:
          "The origin and history of a piece of data — where it came from and who touched it before you saw it.",
      },
      {
        term: "trust",
        definition:
          "Confidence that a person, system, or piece of information will behave as claimed. It should be earned through evidence, not assumed.",
      },
      {
        term: "manipulation",
        definition:
          "Deliberately influencing someone's beliefs or actions through deceptive or hidden means rather than honest persuasion.",
      },
      {
        term: "data poisoning",
        definition:
          "Deliberately injecting false or crafted data into a system, like a matchmaking algorithm, to corrupt its output or bias its decisions.",
      },
    ],
    choices: [
      {
        id: "profile",
        title: "Inspect the match source",
        detail:
          "Trace where the pairing and trust questions are really coming from.",
        outcome:
          "Gemma corners a production assistant and asks who actually built tonight's match. She learns the Matchmaker's recommendation feed pulls from an unnamed “sponsor data partner” — and that compatibility scores between her and Rex spiked the same day that partner's feed was updated. It's the first thread she can pull.",
        lesson:
          "Before trusting a recommendation, ask where its inputs came from. An algorithm is only as trustworthy as the data — and the hands — behind it.",
      },
      {
        id: "timing",
        title: "Compare the prompts",
        detail: "Look for patterns in the questions that reveal manipulation.",
        outcome:
          "Gemma lines up tonight's icebreaker questions against last season's and the pattern jumps out immediately: every question drilling into Rex's work, credentials, and routines was added in the last 48 hours, right after their names were paired. Real chemistry doesn't come with a change log.",
        lesson:
          "Poisoned inputs often leave a timestamp. A sudden, narrow shift in what a system asks or recommends is itself a red flag.",
      },
    ],
  },
  {
    id: 2,
    name: "Trouble in Paradise",
    description:
      "Gemma realizes the romance is a social-engineering operation and decides to counter it with traceable evidence.",
    intro:
      "Gemma realizes the dating game is actually a social-engineering operation, tells Rex the truth, and they decide to feed the operative fake credentials, fabricated Cyber Steel project names, false vulnerabilities, and decoy files with a clear audit trail.",
    lesson:
      "Deception can be exposed by giving an attacker believable but traceable information they think is valuable, then watching the telemetry.",
    vocabulary: [
      {
        term: "social engineering",
        definition:
          "Manipulating a person, rather than a system, into revealing information or taking an action that benefits the attacker.",
      },
      {
        term: "honeytokens",
        definition:
          "Fake credentials, files, or records planted specifically to be stolen, so that any use of them reveals an intruder.",
      },
      {
        term: "traceability",
        definition:
          "The ability to follow a piece of data or an action back to its source, confirming who touched it and when.",
      },
    ],
    choices: [
      {
        id: "audit",
        title: "Feed fake credentials",
        detail:
          "Give the operative plausible login details that can be monitored.",
      },
      {
        id: "screenshot",
        title: "Plant a honeytoken",
        detail:
          "Use a decoy file or traceable document to reveal the leak path.",
      },
    ],
  },
  {
    id: 3,
    name: "The Final Recalculation",
    description:
      "The operative takes the bait and Cyber Steel’s monitoring exposes the attack path.",
    intro:
      "The operative uses the fake credentials, Cyber Steel’s monitoring system lights up, and Gemma and Rex reveal that they poisoned the mission back. Gemma’s line lands cleanly: ‘You thought you were using me to steal Rex’s secrets. We were using you to reveal yours.’",
    lesson:
      "Trust can be rebuilt when verification, restraint, and a shared plan turn manipulation back on the manipulator.",
    vocabulary: [
      {
        term: "monitoring",
        definition:
          "Continuously observing systems and activity so that unusual behavior — like someone using a decoy credential — is caught as it happens.",
      },
      {
        term: "corroboration",
        definition:
          "Confirming a claim or piece of evidence using an independent second source before treating it as true.",
      },
      {
        term: "trust repair",
        definition:
          "Rebuilding confidence between people or systems after deception, through transparency, verification, and consistent follow-through.",
      },
    ],
    choices: [
      {
        id: "investigate",
        title: "Trigger the monitoring",
        detail:
          "Let the traceable bait expose the operative’s identity and location.",
      },
      {
        id: "report",
        title: "Reveal the reversal",
        detail:
          "Use the final confrontation to show Gemma and Rex were working together.",
      },
    ],
  },
];

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Poisoned Paradise backend is running" });
});

app.get("/api/story", (_req, res) => {
  res.json({
    title: "Poisoned Paradise",
    episodes: episodes.map(({ id, name, description }) => ({
      id,
      name,
      description,
    })),
  });
});

app.get("/api/story/:episodeId", (req, res) => {
  const episode = episodes.find(
    (entry) => entry.id === Number(req.params.episodeId),
  );

  if (!episode) {
    return res.status(404).json({ error: "Episode not found" });
  }

  return res.json(episode);
});

app.listen(port, () => {
  console.log(`Poisoned Paradise backend listening on port ${port}`);
});
