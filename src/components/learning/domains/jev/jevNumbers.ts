// Answers of jev-1.14.0 printed in the TypeSafe docs (docs.typesafe.ai/primitives), read on 2026-12-31.

type Answer = readonly [option: string, probability: number];

/** "Shoes arrived two weeks late and in the wrong size. Also I see two charges of $120 on my card. What are you going to do about this?" */
export const TICKET = {
  team: [['Đổi trả', 0.35], ['Giao hàng', 0.11], ['Thanh toán', 0.54]],
  wants: [['Hoàn tiền', 0.46], ['Gửi đôi khác', 0.26], ['Đổi hàng', 0.25], ['Chỉ hỏi', 0.03]],
  delivery: [['Chưa nhận được', 0], ['Giao trễ', 0.65], ['Sai địa chỉ', 0], ['Hỏng khi giao', 0], ['Khác', 0.35]],
  reason: [['Sai cỡ', 1], ['Sai mẫu', 0], ['Hỏng', 0], ['Đổi ý', 0], ['Khác', 0]],
  tone: [['Bình tĩnh', 0], ['Bực bội', 0.77], ['Giận dữ', 0.23]],
} satisfies Record<string, readonly Answer[]>;

/** "My running shoes arrived in the wrong size. Can I swap them for a size 10?" */
export const EASY_TEAM: readonly Answer[] = [['Đổi trả', 1], ['Giao hàng', 0], ['Thanh toán', 0]];

/** "The export button crashes the settings page in Safari. It works in Chrome…", levels 0 to 2. */
export const SEVERITY = { levels: [0, 0.52, 0.48], score: 1.48 };

/** Levels times their probabilities, added up. */
export const expectedLevel = (levels: readonly number[]): number => levels.reduce((sum, p, level) => sum + p * level, 0);

/** "Is the customer asking for a human agent?" on six messages. */
export const WANTS_HUMAN: readonly Answer[] = [
  ['Cảm ơn, xong rồi!', 0.03],
  ['Đặt lại mật khẩu thế nào?', 0.06],
  ['Tôi cần xong trong hôm nay, bằng mọi giá.', 0.26],
  ['Bạn là bot à?', 0.37],
  ['Có cách nào nói chuyện với ai đó về hóa đơn không?', 0.83],
  ['Tôi hỏi ba lần rồi. Cho tôi gặp người thật được không?', 0.98],
];
export const NOUL_CUTS = { no: 0.3, yes: 0.7 };
