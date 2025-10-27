## @hoajs/favicon

Favicon middleware for Hoa.

## Installation

```bash
$ npm i @hoajs/favicon --save
```

## Quick Start

```js
import { Hoa } from 'hoa'
import { favicon } from '@hoajs/favicon'

const app = new Hoa()
app.use(favicon())

app.use(async (ctx) => {
  ctx.res.body = 'Hello, Hoa!'
})

export default app
```

## Documentation

The documentation is available on [hoa-js.com](https://hoa-js.com/middleware/favicon.html)

## Test (100% coverage)

```sh
$ npm test
```

## License

MIT
