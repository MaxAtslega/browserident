# Browser Identifier
This JavaScript module provides functionality for generating hashed footprint, based on various details such as the user agent, platform, language, hardware concurrency, maximum touch points, screen height and width, and device pixel ratio.

## Functions

This module exposes the following functions:

- **`createHashedFootprint`**: Generates a hashed footprint for the user's browser and system, which can then be used as a unique identifier.

## Usage

First, import the `createHashedFootprint` function from the module:

```javascript
import { createHashedFootprint } from './path/to/module';
```

Then, you can generate a hashed footprint like so:

```javascript
const footprint = createHashedFootprint();
console.log(footprint);
```

This will print the hashed footprint to the console.

## Dependencies

This module depends on the `crypto-js` library for the SHA-256 hashing function. You can install it via yarn using the following command:

```bash
yarn add crypto-js
```
