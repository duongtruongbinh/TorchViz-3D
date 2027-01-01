// Recorded by the page code of Lab 4.4 (Qwen2.5-0.5B-Instruct on 200 Banking77 test messages).
type Routed = { name: string; text: string; gloss: string; top: ReadonlyArray<readonly [string, number]>; act: string; wrong?: string };

export const ROUTE_TOPICS = { other: 'Chuyện khác' };
export const ROUTED: readonly Routed[] = [
  { name: 'Mất thẻ', text: 'Oh no!  I lost my card!  Help!', gloss: 'Ôi không, tôi mất thẻ rồi, giúp với!', top: [['Mất thẻ', 1.0], ['Thẻ chưa tới', 0.0], ['Đổi PIN', 0.0]], act: 'Gửi cách khóa thẻ' },
  { name: 'Bị trừ hai lần', text: 'What are my remedies if I think I was charged twice for the same expense?', gloss: 'Bị trừ tiền hai lần cho một món thì tôi làm được gì?', top: [['Bị trừ hai lần', 0.83], ['Chuyện khác', 0.08], ['Đóng tài khoản', 0.08]], act: 'Gửi cách báo trừ hai lần' },
  { name: 'Đặt PIN mới', text: 'My new pin needs to be set.', gloss: 'PIN mới của tôi cần được đặt.', top: [['Đổi PIN', 0.44], ['Bị trừ hai lần', 0.23], ['Tuổi mở tài khoản', 0.14]], act: 'Gửi cách đổi PIN' },
  { name: 'Chờ thẻ mới', text: 'still waiting on my new card', gloss: 'Tôi vẫn đang chờ thẻ mới.', top: [['Thẻ chưa tới', 0.56], ['Mất thẻ', 0.42], ['Tuổi mở tài khoản', 0.01]], act: 'Gửi cách tra thẻ' },
  { name: 'Hoàn tiền', text: 'I need to do a refund', gloss: 'Tôi cần hoàn tiền một món.', top: [['Chuyện khác', 0.51], ['Tuổi mở tài khoản', 0.2], ['Bị trừ hai lần', 0.13]], act: '' },
  { name: 'Đổi tiền', text: 'How do I exchange my GBP to AUD?', gloss: 'Tôi đổi bảng Anh sang đô Úc thế nào?', top: [['Tỉ giá', 1.0], ['Mất thẻ', 0.0], ['Thẻ chưa tới', 0.0]], act: 'Gửi bảng tỉ giá', wrong: 'nhầm, khách hỏi cách đổi tiền' },
];
export const ROUTE_RESULT = { cut: 0.7, total: 200, right: 95, wrong: 14, tokensBefore: 6367, tokensAfter: 2897 };
