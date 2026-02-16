"use client";

import ClickSpark from "@/components/effects/ClickSpark";

type GlobalClickSparkProps = {
  children: React.ReactNode;
};

const GlobalClickSpark = ({ children }: GlobalClickSparkProps) => {
  return (
    <ClickSpark sparkColor="#ffffff" sparkSize={9} sparkRadius={18}>
      {children}
    </ClickSpark>
  );
};

export default GlobalClickSpark;
