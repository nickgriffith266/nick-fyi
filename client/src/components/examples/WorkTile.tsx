import WorkTile from "../WorkTile";

export default function WorkTileExample() {
  return (
    <div className="max-w-sm p-8">
      <WorkTile
        id="verusen"
        name="Verusen"
        tagline="AI-powered materials intelligence platform"
        index={0}
      />
    </div>
  );
}
