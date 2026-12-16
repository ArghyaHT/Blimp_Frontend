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
