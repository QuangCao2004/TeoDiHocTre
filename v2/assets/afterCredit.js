/**
 * Bilingual 4-Act End Credits (After-Credit) script for Tèo Đi Học Trễ (TrollKit v2).
 */
export const AFTER_CREDITS = {
  title: {
    vi: 'TÈO ĐI HỌC TRỄ (TROLLKIT V2)',
    en: "TÈO'S LATE FOR SCHOOL (TROLLKIT V2)"
  },
  subtitle: {
    vi: 'Cuối cùng cũng qua ải 71 màn... mà chưa đập bàn phím 🤡',
    en: 'Cleared all 71 levels... without smashing your keyboard 🤡'
  },
  acts: [
    {
      title: {
        vi: '🎬 Hồi 1: Đội ngũ Sản xuất (Production)',
        en: '🎬 Act 1: Production Team'
      },
      entries: [
        {
          role: { vi: 'Game Designer & Đạo diễn cú lừa', en: 'Game Designer & Mastermind of Trolls' },
          value: { vi: 'Wayne (Wayne Fox)', en: 'Wayne (Wayne Fox)' }
        },
        {
          role: { vi: 'Ý tưởng & Biên kịch', en: 'Story & Script' },
          value: { vi: 'Wayne & Google Gemini', en: 'Wayne & Google Gemini' }
        },
        {
          role: { vi: 'Thiết kế màn chơi', en: 'Level Design' },
          value: { vi: 'Wayne & Google Gemini', en: 'Wayne & Google Gemini' }
        },
        {
          role: { vi: 'Lập trình & Dọn bug', en: 'Programming & Bug Hunting' },
          value: {
            vi: 'Google Gemini, Anthropic Claude & Wayne (copy-paste thủ công 🐒)',
            en: 'Google Gemini, Anthropic Claude & Wayne (artisanal copy-paste 🐒)'
          }
        }
      ]
    },
    {
      title: {
        vi: '🎭 Hồi 2: Dàn Diễn Viên Chính (Starring)',
        en: '🎭 Act 2: Starring Cast'
      },
      entries: [
        {
          role: { vi: 'Tèo', en: 'Tèo' },
          value: { vi: 'Google Gemini & Wayne', en: 'Google Gemini & Wayne' }
        },
        {
          role: { vi: 'Thầy Hiệu Trưởng', en: 'The Principal' },
          value: { vi: 'Google Gemini & Wayne', en: 'Google Gemini & Wayne' }
        },
        {
          role: { vi: 'Cáo Tác Giả (Author Fox)', en: 'Author Fox' },
          value: { vi: 'Wayne & Google Gemini', en: 'Wayne & Google Gemini' }
        },
        {
          role: { vi: 'Báo thủ Exciter & Chị Lead', en: 'Exciter Daredevil & Ninja Lead' },
          value: { vi: 'Google Gemini', en: 'Google Gemini' }
        }
      ]
    },
    {
      title: {
        vi: '🤖 Hồi 3: Khách mời Vũ trụ AI (Special Guest Cast)',
        en: '🤖 Act 3: Special Guest Cast (AI Universe)'
      },
      entries: [
        { role: { vi: 'ChátJPT', en: 'ChátJPT' }, value: { vi: 'OpenAI', en: 'OpenAI' } },
        { role: { vi: 'Geminy', en: 'Geminy' }, value: { vi: 'Google DeepMind', en: 'Google DeepMind' } },
        { role: { vi: 'Claudy', en: 'Claudy' }, value: { vi: 'Anthropic', en: 'Anthropic' } },
        {
          role: { vi: 'GrôkX', en: 'GrôkX' },
          value: {
            vi: 'xAI (muốn gọi là xSI hay gì cũng được 🤡)',
            en: 'xAI (call it xSI or whatever you want 🤡)'
          }
        }
      ]
    },
    {
      title: {
        vi: '🎨 Hồi 4: Hậu trường, Âm thanh & Tài nguyên',
        en: '🎨 Act 4: Behind the Scenes, Audio & Assets'
      },
      entries: [
        {
          role: { vi: 'Âm thanh & Nhạc nền (Web Audio Synth)', en: 'SFX & Music (Web Audio Synth)' },
          value: { vi: 'Google Gemini', en: 'Google Gemini' }
        },
        {
          role: { vi: 'Đồ họa Vector / SVG gốc', en: 'Original Vector / SVG Art' },
          value: { vi: 'Google Gemini (gen bằng code) & Wayne', en: 'Google Gemini (coded SVGs) & Wayne' }
        },
        {
          role: { vi: 'Phim trường Đặc biệt — Màn 65 (Nhịp Đập 715)', en: 'Special Set — Level 65 (7:15 Heartbeat)' },
          value: {
            vi: 'Imagen (Google) & DALL-E (ChatGPT) — một số bức vẫn giữ nguyên tem sao AI để tôn vinh nghệ thuật game mì ăn liền 🤡',
            en: 'Imagen (Google) & DALL-E (ChatGPT) — some sprites proudly keep their AI star watermark as instant-noodle art 🤡'
          }
        },
        {
          role: { vi: 'Nhà tài trợ chính', en: 'Main Sponsor' },
          value: {
            vi: 'Thanh Weekly Limit của Google AI Pro & những lần chạy node --check không ngừng nghỉ',
            en: 'Google AI Pro Weekly Limit bar & endless node --check runs'
          }
        }
      ]
    }
  ],
  finale: {
    title: {
      vi: '📬 Liên hệ & Lời kết',
      en: '📬 Contact & Closing Note'
    },
    lines: [
      {
        vi: 'Gửi góp ý (hoặc gạch đá): Discord wayne.0902 | Email quangcao2004.dev@gmail.com',
        en: 'Feedback (or pitchforks): Discord wayne.0902 | Email quangcao2004.dev@gmail.com'
      },
      {
        vi: 'Cảm ơn đặc biệt: BẠN — người đã kiên nhẫn chơi tới tận dòng này mà chưa đập bàn phím! ❤️🤡',
        en: 'Special Thanks: YOU — for having the patience to reach this very line without smashing your keyboard! ❤️🤡'
      }
    ]
  }
};
