import {
	useBlockProps,
	InnerBlocks,
	InspectorControls,
} from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const { animateIn } = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title={__("Animation Settings", "fg-offcanvas")}>
					<SelectControl
						label={__("Animate In From", "fg-offcanvas")}
						options={[
							{ label: "Top", value: "top" },
							{ label: "Right", value: "right" },
							{ label: "Bottom", value: "bottom" },
							{ label: "Left", value: "left" },
						]}
						onChange={(animateIn) => setAttributes({ animateIn })}
						value={animateIn}
					/>
				</PanelBody>
			</InspectorControls>
			<div {...useBlockProps()}>
				<InnerBlocks />
			</div>
		</>
	);
}
