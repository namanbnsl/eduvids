import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { YoutubeUploadFailure } from "../src/components/youtube-upload-failure";

const renderNotice = (error?: string) =>
  renderToStaticMarkup(createElement(YoutubeUploadFailure, { error }));

test("an upload failure explains that the video is still usable", () => {
  const html = renderNotice();
  assert.match(html, /role="status"/);
  assert.match(html, /still download or share the video/);
  assert.doesNotMatch(html, /title=/);
});

test("only known workflow failures get a public detail", () => {
  assert.match(
    renderNotice("Could not schedule YouTube upload"),
    /title="The upload could not be scheduled\."/,
  );
  assert.match(
    renderNotice(
      "YouTube upload could not be confirmed. Check the channel before retrying.",
    ),
    /title="The upload could not be confirmed\."/,
  );
  const raw = "Synthetic provider response with private details";
  const html = renderNotice(raw);
  assert.doesNotMatch(html, /title=/);
  assert.ok(!html.includes(raw));
});
