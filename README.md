# graphql-privacy-llm

**GraphQL Privacy LLM** is a tool for checking GraphQL schema and data against privacy rules, optionally integrating with an LLM (like OpenAI GPT or a local LLM) to detect potential privacy violations.

---

## Features

- Validate GraphQL schemas against forbidden types and fields.
- Check GraphQL response data against privacy rules.
- Integration with LLMs for advanced privacy checks (simulated or real).
- Easy to extend for new privacy rules.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/mx418499/graphql-privacy-llm.git
cd graphql-privacy-llm
```

## Install dependencies
```bash
npm install
```

## Development
### Build
The source code is in TypeScript. Compile it to JavaScript:
```bash
npm run build
```

This generates the dist/ directory with compiled JS.


Make sure all tests pass before making commits or publishing.