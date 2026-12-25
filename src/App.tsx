import { Image, View } from 'nitro-ui-renderer'
import { ImageLoader } from 'nitro-ui-renderer/hybrids'

// A 1x1 orange PNG.
const png = new Uint8Array([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82,
  0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0, 144, 119, 83,
  222, 0, 0, 0, 12, 73, 68, 65, 84, 120, 156, 99, 248, 31, 197, 13,
  0, 3, 192, 1, 101, 140, 240, 177, 42, 0, 0, 0, 0, 73, 69, 78,
  68, 174, 66, 96, 130,
])

const loader = new ImageLoader(async () => png.slice().buffer, { allowCaching: false })

export function App() {
  return (
    <View layout={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image image={loader} layout={{ width: 200, height: 200 }} />
    </View>
  )
}
