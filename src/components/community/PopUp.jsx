import React, { useState, useMemo, useCallback, Suspense, lazy } from "react";
import toast from "react-hot-toast";
import {
  useCreateCommunityPostMutation,
  useUpdateCommunityPostMutation,
} from "../../redux/apis/communityApi";

// ESM-safe static asset imports (small; safe to keep static)

import userIconUrl from "../../assets/userIcon.jpg";
import photoIcon from "../../assets/photo.svg";
import videoIcon from "../../assets/video.svg";
import pollIcon from "../../assets/poll.svg";
import emojiIcon from "../../assets/emoji.svg";
import { communities } from "../../data/community-data/communityData";

// Lazy-load big icon pack and optional feature UIs
const BiRightArrowAlt = lazy(() =>
  import("react-icons/bi").then((m) => ({ default: m.BiRightArrowAlt }))
);

// Memoized small presentational subcomponents
const ToolButton = React.memo(function ToolButton({
  iconSrc,
  label,
  children,
  onClick,
  asLabel,
  inputProps,
}) {
  if (asLabel) {
    return (
      <label className="flex items-center gap-1 cursor-pointer">
        <img
          src={iconSrc}
          alt={`${label} icon`}
          className="w-5 h-5 sm:w-6 sm:h-6"
        />
        {children /* input */}
        <span className="font-urbanist font-semibold text-[.7rem] sm:text-[.85rem] md:text-[16px]">
          {label}
        </span>
      </label>
    );
  }
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-1">
      <img
        src={iconSrc}
        alt={`${label} icon`}
        className="w-5 h-5 sm:w-6 sm:h-6"
      />
      <span className="font-urbanist font-semibold text-[.7rem] sm:text-[.85rem] md:text-[16px]">
        {label}
      </span>
    </button>
  );
});

const SharePostPopup = ({ onClose, onPost, postToEdit, onUpdate }) => {
  const [createPost, { isLoading }] = useCreateCommunityPostMutation();
  const [updatePost, { isLoading: updating }] =
    useUpdateCommunityPostMutation();

  // Local state
  const [text, setText] = useState(postToEdit?.content || "");
  const [community, setCommunity] = useState(postToEdit?.communityName || "");
  const [media, setMedia] = useState(null); // File

  // Poll and Emoji
  const [poll, setPoll] = useState(postToEdit?.poll || null);
  const [showEmoji, setShowEmoji] = useState(false);

  // Handlers (memoized)
  const onChangeCommunity = useCallback(
    (e) => setCommunity(e.target.value),
    []
  );
  const onChangeText = useCallback((e) => setText(e.target.value), []);

  const setMediaFile = useCallback((file) => {
    if (!file) return;
    const isImage = file.type?.startsWith("image/");
    const isVideo = file.type?.startsWith("video/");
    if (!isImage && !isVideo) {
      toast.error("Please select an image or video file");
      return;
    }
    const MAX_MB = isVideo ? 100 : 20;
    if (file.size > MAX_MB * 1024 * 1024) {
      toast.error(`File too large (max ${MAX_MB}MB)`);
      return;
    }
    setMedia(file);
  }, []);

  const togglePoll = useCallback(() => {
    setPoll((p) => (p ? null : { question: "", options: ["", ""] }));
  }, []);

  const addEmoji = useCallback((emoji) => {
    setText((prev) => (prev ? prev + " " + emoji : emoji));
    setShowEmoji(false);
  }, []);

  // Derived values (memoized)
  const isSubmitting = isLoading || updating;

  const mediaType = useMemo(() => {
    if (!media) return null;
    return media.type?.startsWith("video/") ? "VIDEO" : "IMAGE";
  }, [media]);

  const isPollValid = useMemo(() => {
    if (!poll) return true;
    const q = poll.question?.trim();
    const validOptions = (poll.options || [])
      .map((o) => o.trim())
      .filter(Boolean);
    return Boolean(q) && validOptions.length >= 2;
  }, [poll]);

  const canSubmit = useMemo(() => {
    const hasTextOrMediaOrPoll =
      Boolean(text && text.trim()) || Boolean(media) || Boolean(poll);
    return Boolean(community) && hasTextOrMediaOrPoll && isPollValid;
  }, [community, text, media, poll, isPollValid]);

  const buildFormData = useCallback(() => {
    const fd = new FormData();
    if (media) {
      fd.append("file", media);
      fd.append("mediaType", mediaType);
    }
    fd.append("content", text || "");
    fd.append("communityName", community);

    if (poll) {
      fd.append("pollQuestion", poll.question || "");
      (poll.options || []).forEach((opt, idx) => {
        fd.append(`pollOptions[${idx}]`, opt || "");
      });
    }
    return fd;
  }, [media, mediaType, text, community, poll]);

  const handleSubmit = useCallback(async () => {
    if (!community) {
      toast.error("Please select a community");
      return;
    }
    if (!(Boolean(text && text.trim()) || media || poll)) {
      toast.error("Please add some content");
      return;
    }
    if (poll && !isPollValid) {
      toast.error("Please complete the poll (question + at least 2 options)");
      return;
    }

    const payload = buildFormData();
    try {
      if (postToEdit) {
        await updatePost({ id: postToEdit.id, formData: payload }).unwrap();
        toast.success("Post updated successfully");
        onUpdate?.();
      } else {
        await createPost(payload).unwrap();
        toast.success("Post created successfully");
        onPost?.();
      }
      onClose();
    } catch (e) {
      const msg = e?.data?.message || e?.error || "Something went wrong";
      toast.error(String(msg));
    }
  }, [
    community,
    text,
    media,
    poll,
    isPollValid,
    buildFormData,
    postToEdit,
    updatePost,
    createPost,
    onUpdate,
    onPost,
    onClose,
  ]);

  return (
    <div className="w-[90vw] max-w-xl mx-auto overflow-y-auto rounded-2xl bg-white py-4 sm:p-6 md:p-8">
      {/* Heading */}
      <p className="font-urbanist text-center font-semibold md:text-[28px] text-[1rem] text-black">
        {postToEdit ? "Update your post" : "Share your thoughts"}
      </p>

      <div className="flex flex-col gap-4">
        {/* User */}
        <div className="flex items-center gap-3 px-4">
          <img
            src={userIconUrl}
            alt="User"
            className="rounded-full w-12 h-12 object-cover"
            loading="lazy"
          />
          <p className="font-urbanist text-[#111116] font-semibold text-base">
            Tyler Durden
          </p>
        </div>

        {/* Community */}
        <select
          value={community}
          onChange={onChangeCommunity}
          className="w-fit bg-transparent focus:outline-none text-[#000000] md:text-base text-[.75rem] font-medium font-urbanist cursor-pointer"
        >
          <option value="">Select community</option>
          {communities.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>

        {/* Text */}
        <div className="text-[#000000]">
          <p className="md:text-[30px] text-[1rem] font-semibold mb-1 font-urbanist">
            What you wanna share now?
          </p>
          <textarea
            placeholder="Describe more!"
            defaultValue={postToEdit?.content || ""}
            onChange={onChangeText}
            className="w-full h-40 md:text-[25px] text-[.75rem] font-normal placeholder:text-[#949494] focus:outline-none font-urbanist"
          />
        </div>

        {/* Poll (lazy-loaded) */}
        {poll && (
          <Suspense
            fallback={
              <div className="border rounded-lg p-3 text-sm text-gray-500">
                Loading poll...
              </div>
            }
          ></Suspense>
        )}

        {/* Bottom Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-[#949494]">
          {/* Tools area: mobile-responsive */}
          <div className="flex items-center gap-3 sm:gap-5 text-[#949392]">
            {/* Photo */}
            <ToolButton iconSrc={photoIcon} label="Photo" asLabel>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setMediaFile(e.target.files?.[0])}
                className="hidden"
              />
            </ToolButton>

            {/* Video */}
            <ToolButton iconSrc={videoIcon} label="Video" asLabel>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => setMediaFile(e.target.files?.[0])}
                className="hidden"
              />
            </ToolButton>

            {/* Poll toggle */}
            <ToolButton
              iconSrc={pollIcon}
              label={"Poll"}
              onClick={togglePoll}
            />

            {/* Emoji picker (lazy-loaded) */}
            <div className="relative">
              <ToolButton
                iconSrc={emojiIcon}
                label="Emoji"
                onClick={() => setShowEmoji((s) => !s)}
              />
              {showEmoji && (
                <Suspense
                  fallback={
                    <div className="absolute z-20 mt-2 bg-white border rounded shadow p-2 text-sm">
                      Loading…
                    </div>
                  }
                ></Suspense>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || isSubmitting}
            className={`flex items-center px-4 sm:px-5 py-2 rounded-full border-[0.2px] border-[#949494] text-white font-urbanist font-semibold text-[.75rem] sm:text-[.9rem] md:text-[20px]
              ${
                !canSubmit || isSubmitting
                  ? "bg-[#f25a29]/60 cursor-not-allowed"
                  : "bg-[#F25A29]"
              }`}
            aria-disabled={!canSubmit || isSubmitting}
          >
            {postToEdit
              ? updating
                ? "Updating..."
                : "Update"
              : isLoading
              ? "Posting..."
              : "Post"}
            <Suspense
              fallback={<span className="ml-2 w-5 h-5 bg-white/50 rounded" />}
            >
              <BiRightArrowAlt className="ml-2 text-xl sm:text-2xl" />
            </Suspense>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SharePostPopup;
