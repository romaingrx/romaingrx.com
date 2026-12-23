declare module "*.excalidraw" {
	import type { ExcalidrawFile } from "@/lib/excalidraw";
	const data: ExcalidrawFile;
	export default data;
}

interface Window {
	/** Defined inline in the base layout, so the theme is set before first paint. */
	applyTheme(): void;
}
