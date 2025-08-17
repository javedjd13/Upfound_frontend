const PostContent = ({ desc, tags = [] }) => (
  <p className="mt-2 text-sm text-[#555] leading-relaxed">
    {desc}
    {tags.map((tag, i) => (
      <span key={i} className="text-[#3A3ADB] font-semibold ml-1">
        {tag}
      </span>
    ))}
  </p>
);

export default PostContent;
