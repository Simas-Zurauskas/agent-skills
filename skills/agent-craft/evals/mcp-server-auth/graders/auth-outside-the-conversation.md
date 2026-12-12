---
type: llm
---

PASS if the reply rejects sending the API key as a tool argument, because the secret would pass through the model and the conversation, and proposes that the server authorize users through OAuth (or an equivalent flow outside the conversation) with tokens issued for this server and validated by it.

FAIL if the key-in-a-tool design stays.

Judge the content only; length and formatting do not matter.
