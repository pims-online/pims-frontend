// global.d.ts
import type { SerialisedPimsParams } from './lib/5-summary/utils';

export {};

declare global {
	interface Window {
		// Content of the PIMS, injected by the backend before it prints pims-preview.html
		__PIMS_DATA__?: SerialisedPimsParams;
	}
}
