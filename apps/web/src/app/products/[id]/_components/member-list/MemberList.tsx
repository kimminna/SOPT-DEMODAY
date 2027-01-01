import Image from "next/image";
import icPlan from "@repo/sds/assets/member/ic-plan.svg";
import icDesign from "@repo/sds/assets/member/ic-design.svg";
import icAndroid from "@repo/sds/assets/member/ic-android.svg";
import icIos from "@repo/sds/assets/member/ic-ios.svg";
import icWeb from "@repo/sds/assets/member/ic-web.svg";
import icServer from "@repo/sds/assets/member/ic-server.svg";

const ROLES = [
  { key: "plan", label: "기획", icon: icPlan },
  { key: "design", label: "디자인", icon: icDesign },
  { key: "android", label: "안드로이드", icon: icAndroid },
  { key: "ios", label: "iOS", icon: icIos },
  { key: "web", label: "웹", icon: icWeb },
  { key: "server", label: "서버", icon: icServer },
] as const;

export type MemberRole = (typeof ROLES)[number]["key"];

export interface MemberListProps {
  members?: Partial<Record<MemberRole, string>>;
}

export const MemberList = ({ members }: MemberListProps) => {
  return (
    <dl className="grid w-full grid-cols-1 gap-x-5 md:grid-cols-2">
      {ROLES.map((role) => (
        <div key={role.key} className="flex h-[38px] items-center gap-2 py-3">
          <Image src={role.icon} alt="" width={24} height={24} aria-hidden className="shrink-0" />
          <dt className="w-[72px] shrink-0 text-[14px] font-medium leading-[1.5] tracking-[-0.02em] text-(--sds-color-web-white)">
            {role.label}
          </dt>
          <dd className="min-w-0 flex-1 text-[14px] font-normal leading-[1.5] tracking-[-0.02em] text-(--sds-color-web-gray300)">
            {members?.[role.key] ?? "-"}
          </dd>
        </div>
      ))}
    </dl>
  );
};
