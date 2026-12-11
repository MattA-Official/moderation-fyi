// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Your custom configs here
  // Third-party Claude skills are copied unchanged from upstream, so leave them unlinted
  { ignores: ['.claude/**'] },
)
