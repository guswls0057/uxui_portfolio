function P3MeshBackdrop({ variant = 'cover' }) {
  return (
    <div className={`p3-mesh p3-mesh--${variant}`} aria-hidden="true">
      <div className="p3-mesh__blob p3-mesh__blob--blue" />
      <div className="p3-mesh__blob p3-mesh__blob--pink" />
      <div className="p3-mesh__blob p3-mesh__blob--amber" />
    </div>
  );
}

export default P3MeshBackdrop;
