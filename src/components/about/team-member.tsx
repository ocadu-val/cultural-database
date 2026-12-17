import Image from "next/image";

interface TeamMemberProps {
  name: string;
  role: string;
  avatarUrl?: string;
}

export function TeamMember({ name, role, avatarUrl }: TeamMemberProps) {
  return (
    <div className="w-fit flex items-center gap-4">
      <div className="w-16 h-16 rounded-full bg-gray-300 shrink-0 overflow-hidden">
        {avatarUrl ? <Image src={avatarUrl} alt={`${name}'s avatar`} width={64} height={64} className="w-full h-full object-cover" /> : null}
      </div>
      <div>
        <p className="font-semibold text-base">{name}</p>
        <p className="text-base">{role}</p>
      </div>
    </div>
  );
}
