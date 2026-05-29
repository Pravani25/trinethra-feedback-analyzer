module.exports = function generatePrompt(transcript, rubric) {

return `
You are an expert psychology assessment assistant.

Analyze the supervisor feedback transcript carefully.

Transcript:
${transcript}

Rubric:
${JSON.stringify(rubric, null, 2)}

Return ONLY valid JSON in this exact format:

{
  "evidence": [
    {
      "quote": "",
      "type": "positive"
    }
  ],
  "rubric_score": {
    "score": 1,
    "justification": ""
  },
  "kpi_mapping": [
    ""
  ],
  "gap_analysis": [
    ""
  ],
  "follow_up_questions": [
    ""
  ]
}

Rules:
- Extract direct behavioral evidence
- Give realistic scoring
- Mention missing assessment areas
- Suggest useful follow-up questions
- Output ONLY JSON
`;

}