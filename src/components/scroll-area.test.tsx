import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { ScrollArea } from "./ui/scroll-area";

describe("ScrollArea", () => {
	it.each([
		[undefined, ["vertical"]],
		["horizontal", ["horizontal"]],
		["both", ["horizontal", "vertical"]],
	] as const)(
		"renders the expected scrollbars for %s",
		async (orientation, expected) => {
			const { container } = await render(
				<ScrollArea type="always" orientation={orientation}>
					Content
				</ScrollArea>,
			);

			const bars = container.querySelectorAll(
				'[data-slot="scroll-area-scrollbar"]',
			);
			expect(
				Array.from(bars, (bar) => bar.getAttribute("data-orientation")).sort(),
			).toEqual(expected);
		},
	);
});
