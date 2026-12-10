declare module 'bplist-parser' {
  /** 解析 binary plist，返回顶层对象数组（顶层是数组时 parsed[0] 才是数组） */
  export function parseBuffer(buffer: Buffer): unknown[]
  export function parseFile(filename: string): unknown[]
}
