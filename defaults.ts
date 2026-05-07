export const defaultStats = {
  totalMembers: 5243,
  onlineMembers: 1187,
  channelsCount: 58,
  rolesCount: 24,
  totalScreenshots: 12800,
  totalResources: 4300,
};

export interface Member {
  id: string;
  name: string;
  discord: string;
  note?: string;
}

export interface MemberLists {
  founders: Member[];
  admins: Member[];
  streamers: Member[];
  designers: Member[];
  programmers: Member[];
  editors: Member[];
  ticketors: Member[];
  moderators: Member[];
  soundDesigners: Member[];
}

export const defaultMembers: MemberLists = {
  founders: [
    { id: "fo1", name: "Rilonc", discord: "rilonc", note: "مؤسس المجتمع" },
  ],
  admins: [
    { id: "ad1", name: "Admin-Alpha", discord: "alpha.rilonc", note: "الإدارة العليا" },
    { id: "ad2", name: "Admin-Beta", discord: "beta.rilonc", note: "الإدارة العليا" },
  ],
  streamers: [
    { id: "st1", name: "Streamer-01", discord: "streamer01", note: "ستريمر رسمي" },
    { id: "st2", name: "Streamer-02", discord: "streamer02", note: "ستريمر رسمي" },
    { id: "st3", name: "Streamer-03", discord: "streamer03", note: "ستريمر رسمي" },
  ],
  designers: [
    { id: "de1", name: "Designer-01", discord: "design01", note: "مصمم جرافيك" },
    { id: "de2", name: "Designer-02", discord: "design02", note: "مصمم UI/UX" },
  ],
  programmers: [
    { id: "pr1", name: "Dev-01", discord: "dev01", note: "مطور ويب" },
    { id: "pr2", name: "Dev-02", discord: "dev02", note: "مطور بوتات" },
  ],
  editors: [
    { id: "ed1", name: "Editor-01", discord: "edit01", note: "مونتاج" },
    { id: "ed2", name: "Editor-02", discord: "edit02", note: "موشن جرافيك" },
  ],
  ticketors: [
    { id: "ti1", name: "Ticket-01", discord: "ticket01", note: "دعم فني" },
    { id: "ti2", name: "Ticket-02", discord: "ticket02", note: "دعم فني" },
  ],
  moderators: [
    { id: "mo1", name: "Mod-01", discord: "mod01", note: "مشرف" },
    { id: "mo2", name: "Mod-02", discord: "mod02", note: "مشرف" },
  ],
  soundDesigners: [
    { id: "so1", name: "Sound-01", discord: "sound01", note: "مؤثرات صوتية" },
  ],
};

export const defaultAnnouncements = [
  {
    id: "1",
    title: "افتتاح سيرفر Rilonc رسمياً",
    content: "نحن فخورون بالإعلان عن افتتاح سيرفر Rilonc — المجتمع الإبداعي العربي الشامل للمصممين والمبرمجين والمحررين وكل المبدعين.",
    date: new Date().toISOString()
  },
  {
    id: "2",
    title: "تم إضافة قسم لقطات Outlaw",
    content: "تم إضافة قسم جديد مخصص للقطات Outlaw مع أكثر من 500 لقطة عالية الجودة جاهزة للاستخدام.",
    date: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "3",
    title: "حزمة كرومات جديدة",
    content: "تمت إضافة حزمة كرومات احترافية جديدة تضم أكثر من 200 كروما عالي الجودة لمختلف الاستخدامات.",
    date: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

export const defaultServerInfo = {
  name: "Rilonc",
  description: "المجتمع الإبداعي العربي الشامل — مصممين، مبرمجين، محررين، وكل المبدعين في مكان واحد.",
  discordLink: "https://discord.gg/rilonc",
  twitterLink: "https://twitter.com/rilonc",
  youtubeLink: "https://youtube.com/rilonc"
};
