export function checkPermission(
  permissionRoles: string[],
  authRoles: string[] | undefined
) {
  return (
    permissionRoles &&
    authRoles &&
    permissionRoles.some((v) => authRoles.includes(v))
  );
}
// export const S3ReplacementGroupImage = (props: any) => {
//   let { image, replacementGroupId, src, ...propsData } = props;
//   if (image && image.file) {
//     if (image.file.includes('https://') || image.file.includes('http://')) {
//       src = image.file;
//     } else {
//       src = `${process.env.S3_BASE_URL}/productReplacementGroupLog/files/${image.user_product_replacement_group_log_id}/${image.file}`;
//     }
//   } else if (replacementGroupId) {
//     src = `${process.env.S3_BASE_URL}/products/images/${replacementGroupId}/${src}`;
//   }
//   return (
//     <ReplacementImage
//       {...propsData}
//       src={src}
//       component={'replacement_image'}
//     />
//   );
// };
// export const ReplacementGroupImage = (props: any) => {
//   function addDefaultSrc(event: any) {
//     event.target.src = Images.ImageFile;
//   }
//   return <img {...props} onError={addDefaultSrc} />;
// };
// export const ReplacementImage = (props: any) => {
//   function addDefaultSrc(event: any) {
//     event.target.src = Images.ImageFile;
//   }
//   return <img {...props} onError={addDefaultSrc} />;
// };
