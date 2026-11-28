/*
 • Nama: sound-sticker.test.mjs
 • Author: Julz
 • Lokasi File: test/sound-sticker.test.mjs
 • Deskripsion: Tes encode dan decode sound sticker, audioStickerMessage (134) dan StickerMessage.audioMessage (26)
 */
/*
 * © JULZ-MD
 * Since     : 2026
 * Channel   : https://whatsapp.com/channel/0029VbCHQVp96H4IWVAEao0j
 * upgrade ke reseller 6281547508744
 */
import assert from "node:assert/strict";
import { proto } from "../WAProto/index.js";
import { normalizeMessageContent } from "../lib/Utils/messages.js";

const audio = { mimetype: "audio/ogg; codecs=opus", seconds: 3, ptt: true, fileLength: 1234 };
const sticker = { mimetype: "image/webp", isAnimated: true, audioMessage: audio };

const msg = proto.Message.create({ audioStickerMessage: { message: { stickerMessage: sticker } } });
const bytes = proto.Message.encode(msg).finish();
const out = proto.Message.decode(bytes);

assert.ok(out.audioStickerMessage, "field 134 hilang");
assert.equal(out.audioStickerMessage.message.stickerMessage.audioMessage.mimetype, "audio/ogg; codecs=opus");
assert.equal(out.audioStickerMessage.message.stickerMessage.audioMessage.seconds, 3);
assert.equal(out.audioStickerMessage.message.stickerMessage.isAnimated, true);
assert.ok("audioMessage" in proto.Message.StickerMessage.prototype);
assert.ok(normalizeMessageContent(out).stickerMessage, "normalize tidak membuka audioStickerMessage");

const plain = proto.Message.decode(proto.Message.encode(proto.Message.create({ stickerMessage: { mimetype: "image/webp" } })).finish());
assert.equal(plain.stickerMessage.mimetype, "image/webp");
assert.equal(plain.stickerMessage.audioMessage ?? null, null);

console.log("sound-sticker ok");
