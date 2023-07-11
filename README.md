# Browser Identifier
This JavaScript module provides functionality for generating bash64 footprint, based on various details such as the user agent, platform, language, hardware concurrency, maximum touch points, screen height and width, and device pixel ratio.

Example: `Mozilla/5.0-(X11; Linux x86_64; rv:109.0)-Linux x86_64-en-US-8-0-1200-1920-1`

## Functions

This module exposes the following functions:

- **`createBash64Footprint`**: Generates a hashed footprint for the user's browser and system, which can then be used as a unique identifier.

## Usage

First, import the `createBash64Footprint` function from the module:

```javascript
import { createBash64Footprint } from './path/to/module';
```

Then, you can generate a bash64 footprint like so:

```javascript
const footprint = createBash64Footprint();
console.log(footprint);
```

This will print the bash64 footprint to the console.

