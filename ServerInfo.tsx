import { useLocalStorage } from "@/hooks/use-local-storage";
import { defaultServerInfo } from "@/lib/defaults";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Save, Globe, Twitter, Youtube } from "lucide-react";

export default function ServerInfo() {
  const [info, setInfo] = useLocalStorage("server_info", defaultServerInfo);

  const handleSave = () => {
    toast.success("تم حفظ معلومات السيرفر بنجاح");
  };

  return (
    <div className="space-y-8 text-white max-w-3xl">
      <div>
        <h1 className="text-3xl font-extrabold mb-1">معلومات السيرفر</h1>
        <p className="text-white/50">تعديل المعلومات الأساسية للسيرفر والروابط.</p>
      </div>

      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="text-xl text-white">المعلومات الأساسية</CardTitle>
          <CardDescription className="text-white/50">هذه المعلومات تظهر في الصفحة الرئيسية.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-white/60">اسم السيرفر</Label>
            <Input
              data-testid="input-info-name"
              value={info.name}
              onChange={(e) => setInfo({ ...info, name: e.target.value })}
              className="bg-black/50 border-white/10 text-white focus-visible:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-white/60">الوصف</Label>
            <Textarea
              data-testid="input-info-desc"
              value={info.description}
              onChange={(e) => setInfo({ ...info, description: e.target.value })}
              className="bg-black/50 border-white/10 text-white focus-visible:ring-primary min-h-[100px]"
            />
          </div>

          <div className="space-y-4 pt-4 border-t border-white/8">
            <h3 className="font-bold text-primary">الروابط</h3>

            <div className="space-y-2">
              <Label className="text-white/60 flex items-center gap-2">
                <Globe className="w-4 h-4" /> رابط دعوة ديسكورد
              </Label>
              <Input
                data-testid="input-info-discord"
                value={info.discordLink}
                onChange={(e) => setInfo({ ...info, discordLink: e.target.value })}
                className="bg-black/50 border-white/10 text-white focus-visible:ring-primary"
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/60 flex items-center gap-2">
                <Twitter className="w-4 h-4" /> رابط منصة إكس (Twitter)
              </Label>
              <Input
                data-testid="input-info-twitter"
                value={info.twitterLink}
                onChange={(e) => setInfo({ ...info, twitterLink: e.target.value })}
                className="bg-black/50 border-white/10 text-white focus-visible:ring-primary"
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/60 flex items-center gap-2">
                <Youtube className="w-4 h-4" /> رابط يوتيوب
              </Label>
              <Input
                data-testid="input-info-youtube"
                value={info.youtubeLink}
                onChange={(e) => setInfo({ ...info, youtubeLink: e.target.value })}
                className="bg-black/50 border-white/10 text-white focus-visible:ring-primary"
                dir="ltr"
              />
            </div>
          </div>

          <Button data-testid="btn-save-info" onClick={handleSave} className="bg-primary text-black hover:bg-primary/90 font-bold shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <Save className="w-4 h-4 ml-2" /> حفظ التغييرات
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
