const AuthDivider = ({ text = 'or' }) => {
  return (
    <div className="flex items-center gap-4 my-6">
      <div className="flex-1 h-px bg-base-300" />
      <span className="text-sm text-base-content/50 uppercase">{text}</span>
      <div className="flex-1 h-px bg-base-300" />
    </div>
  );
};

export default AuthDivider;