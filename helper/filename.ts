const FILE_TYPES = {
  pdf: {
    icon: "picture_as_pdf",
    color: "text-red-500",
  },

  doc: {
    icon: "description",
    color: "text-blue-500",
  },

  docx: {
    icon: "description",
    color: "text-blue-500",
  },

  md: {
    icon: "code",
    color: "text-gray-500",
  },

  txt: {
    icon: "article",
    color: "text-gray-500",
  },

  epub: {
    icon: "menu_book",
    color: "text-green-500",
  },

  html: {
    icon: "html",
    color: "text-orange-500",
  },

  csv: {
    icon: "table_chart",
    color: "text-emerald-500",
  },

  ppt: {
    icon: "slideshow",
    color: "text-orange-500",
  },

  pptx: {
    icon: "slideshow",
    color: "text-orange-500",
  },

  jpg: {
    icon: "image",
    color: "text-purple-500",
  },

  jpeg: {
    icon: "image",
    color: "text-purple-500",
  },

  png: {
    icon: "image",
    color: "text-purple-500",
  },
} as const;

export function getFileIcon(filename: string) {
  const extension = filename.split(".").pop()?.toLowerCase();

  return (
    FILE_TYPES[extension as keyof typeof FILE_TYPES] ?? {
      icon: "insert_drive_file",
      color: "text-gray-400",
    }
  );
}