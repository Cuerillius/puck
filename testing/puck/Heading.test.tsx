import { headingConfig } from "@components/puck/Heading";
import { createPuckProps } from "@lib/testing/puckProps";
import { render } from "@lib/testing/render";
import { expect, test } from "vitest";

test("renders h1", async () => {
    const { container } = await render(
        <headingConfig.render {...createPuckProps()} level="h1" textAlign="center" text="Text" />
    );
    await expect(container).toMatchScreenshot();
});

test("renders h2", async () => {
    const { container } = await render(
        <headingConfig.render {...createPuckProps()} level="h2" textAlign="right" text="Text" />
    );
    await expect(container).toMatchScreenshot();
});
