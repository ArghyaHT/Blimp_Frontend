export const isVerifiedCampaign = (item) => {
  if (!item) return false;
  // If explicitly unapproved (0), rejected (2), or explicitly unverified (0/false)
  const approved = item.is_approved;
  const verified = item.is_verified;
  if (
    approved === 0 ||
    approved === "0" ||
    approved === 2 ||
    approved === "2" ||
    verified === 0 ||
    verified === "0" ||
    verified === false
  ) {
    return false;
  }
  return true;
};

/**
 * Resolve the URL path segment for a campaign, preferring DB slug,
 * falling back to a slugified campaign name, and finally the numeric ID.
 */
export const getCampaignPathSegment = (item) => {
  if (!item) return "";
  const explicitSlug = typeof item.slug === "string" ? item.slug.trim() : "";
  if (explicitSlug) return explicitSlug;

  const rawName =
    typeof item.campaign_name === "string" ? item.campaign_name : "";
  const derivedSlug = rawName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (derivedSlug) return derivedSlug;
  return item.id ?? "";
};
