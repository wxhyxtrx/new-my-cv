const urls = import.meta.glob<string>('../assets/**/*.webp', { eager: true, query: '?url', import: 'default' })
const byName = new Map(Object.entries(urls).map(([path, url]) => [path.split('/').at(-1), url]))

/** undefined when the file is missing, e.g. a picture without permission to publish. */
export const imageUrl = (file: string) => byName.get(file)
