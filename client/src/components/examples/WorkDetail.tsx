import WorkDetail from "../WorkDetail";

export default function WorkDetailExample() {
  return (
    <div className="p-8">
      <WorkDetail
        id="verusen"
        name="Verusen"
        role="Senior Product Designer"
        tools={["Figma", "React", "TypeScript", "Tailwind CSS", "GraphQL"]}
        timeline="2022 - Present"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
        context="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl nec ultricies lacinia, nisl nisl aliquam nisl, nec aliquam nisl nisl sit amet nisl."
      />
    </div>
  );
}
