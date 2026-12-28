# Contributing to nocap

Use Node.js 22 or newer. This path needs no model, API key or Claude session.

```sh
npm ci
npm run build
node examples/classify-tools.mjs
npm run typecheck
npm run lint
npm test
```

[The example](examples/classify-tools.mjs) sends three sample tool descriptions to the classifier. It reads no user file, starts no shell and publishes nothing. Look for low, medium and high in order. Rebuild after editing TypeScript.

## A good first change

For a misclassified action, add a synthetic case and a nearby counterexample in [test/riskClassifier.test.ts](test/riskClassifier.test.ts). Run `npm test -- test/riskClassifier.test.ts`. Check the explanation as well as the risk level. The [classifier](src/permission/riskClassifier.ts) describes an action. It does not authorize one.

Include the expected risk level, what users should see and which checks passed. Do not attach personal configuration, transcripts or credentials.
