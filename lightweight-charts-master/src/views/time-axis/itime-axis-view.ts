// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { TimeAxisViewRenderer } from '../../renderers/time-axis-view-renderer';

export interface ITimeAxisView {
	renderer(): TimeAxisViewRenderer;
}
