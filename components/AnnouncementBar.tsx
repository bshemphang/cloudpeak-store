const announcements = [
  'WINTER TALES DEC 17 TO 19, WARD\'S LAKE',
  'DEC 12 POLO AND LARITI, PLAN YOUR NIGHT RETURN',
  'SHILLONG SUNSET ABOUT 4:30 PM IN WINTER',
  'CASH IN RS 50, RS 100 AND RS 200 NOTES',
  'CHECKED ON FOOT IN SHILLONG, NOT COPIED FROM AGENCIES',
];

export default function AnnouncementBar() {
  const content = announcements.map((text) => (
    <span key={text} className="flex items-center gap-3 shrink-0">
      <span className="text-summitGold">◆</span>
      <span>{text}</span>
    </span>
  ));

  return (
    <div className="w-full bg-midnightNavyDark text-summitGold overflow-hidden py-2.5 border-b border-summitGold/20">
      <div className="flex animate-marquee whitespace-nowrap">
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center gap-10 px-5 shrink-0">
            {content}
          </div>
        ))}
      </div>
    </div>
  );
}
