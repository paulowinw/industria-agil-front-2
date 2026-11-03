import {
  Airplay,
  BarChart,
  Box,
  Calendar,
  CheckSquare,
  Clock,
  Cloud,
  Command,
  Edit,
  FileText,
  Film,
  FolderPlus,
  GitPullRequest,
  Heart,
  HelpCircle,
  Home,
  Image,
  Layers,
  List,
  Mail,
  Map,
  MessageCircle,
  Package,
  Radio,
  Search,
  Server,
  ShoppingBag,
  Sunrise,
  Users,
  Zap,
} from "react-feather";

export const MENUITEMS = [
  {
    menutitle: "DashBoard",
    Items: [
      {
        title: "Dashboard",
        icon: Home,
        type: "sub",
        active: false,
        children: [
          { path: `/dashboard/default`, title: "Default", type: "link" },
          { path: `/dashboard/ecommerce`, title: "Ecommerce", type: "link" },
          { path: `/dashboard/project`, title: "Project", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Widgets",
    Items: [
      {
        title: "Widgets",
        icon: Airplay,
        type: "sub",
        active: false,
        children: [
          { path: `/widgets/general`, title: "General", type: "link" },
          { path: `/widgets/chart`, title: "Chart", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Project",
    Items: [
      {
        title: "Project",
        icon: Box,
        type: "sub",
        active: false,
        children: [
          { path: `/project/projectlist`, title: "Project list", type: "link" },
          { path: `/project/createlist`, title: "Create list", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "File Manager",
    Items: [{ path: `/filemanager`, bookmark: true, icon: GitPullRequest, title: "File Manager", type: "link" }],
  },

  {
    menutitle: "Ecommerce",
    Items: [
      {
        title: "Ecommerce",
        icon: ShoppingBag,
        type: "sub",
        active: false,
        children: [
          { path: `/ecommerce/product`, title: "Product", type: "link" },
          { path: `/ecommerce/productpage`, title: "Product Page", type: "link" },
          { path: `/ecommerce/productlist`, title: "Product List", type: "link" },
          { path: `/ecommerce/paymentdetails`, title: "Payment Detail", type: "link" },
          { path: `/ecommerce/orderhistory`, title: "Order History", type: "link" },
          { path: `/ecommerce/invoice`, title: "Invoice", type: "link" },
          { path: `/ecommerce/cart`, title: "Cart", type: "link" },
          { path: `/ecommerce/wishlist`, title: "Wishlist", type: "link" },
          { path: `/ecommerce/checkout`, title: "Checkout", type: "link" },
          { path: `/ecommerce/pricing`, title: "Pricing", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Email",
    Items: [
      {
        title: "Email",
        icon: Mail,
        type: "sub",
        active: false,
        children: [
          { path: `/email/mailbox`, title: "Mail Box", type: "link" },
          { path: `/email/readmail`, title: "Read Mail", type: "link" },
          { path: `/email/compose`, title: "Compose", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Chat",
    Items: [
      {
        title: "Chat",
        icon: MessageCircle,
        type: "sub",
        active: false,
        children: [
          { path: `/chat/chatapp`, title: "ChatApp", type: "link" },
          { path: `/chat/videocall`, title: "Video Call", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Users",
    Items: [
      {
        title: "Users",
        icon: Users,
        type: "sub",
        active: false,
        children: [
          { path: `/users/userprofile`, title: "User Profile", type: "link" },
          { path: `/users/useredit`, title: "User Edit", type: "link" },
          { path: `/users/usercard`, title: "User Cards", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Bookmarks",
    Items: [{ path: `/bookmarks`, icon: Heart, title: "Bookmarks", type: "link" }],
  },
  {
    menutitle: "Contacts",
    Items: [
      {
        path: `/contacts`,
        title: "Contacts",
        icon: List,
        type: "link",
        active: false,
      },
    ],
  },
  {
    menutitle: "Tasks",
    Items: [{ path: `/tasks`, bookmark: true, icon: CheckSquare, title: "Tasks", type: "link" }],
  },
  {
    menutitle: "Calender",
    Items: [
      {
        title: "Calender",
        icon: Calendar,
        type: "sub",
        active: false,
        children: [
          { path: `/calandar/basic-calandar`, type: "link", title: "Calender" },
          { path: `/calandar/draggable-calandar`, type: "link", title: "Draggable" },
        ],
      },
    ],
  },
  {
    menutitle: "Social App",
    Items: [{ path: `/social-app`, bookmark: true, icon: Zap, title: "Social App", type: "link" }],
  },
  {
    menutitle: "To-Do",
    Items: [
      {
        path: `/todo`,
        title: "To-Do",
        icon: Clock,
        type: "link",
        active: false,
      },
    ],
  },
  {
    menutitle: "Search Result",
    Items: [{ path: `/searchresult`, icon: Search, title: "Search Result", type: "link" }],
  },
  {
    menutitle: "Forms",
    Items: [
      {
        title: "Forms",
        icon: FileText,
        type: "sub",
        active: false,
        children: [
          {
            title: " Form Controls ",
            type: "sub",
            children: [
              { title: "Form Validation", type: "link", path: `/forms-control/formValidation` },
              { title: "Basic Input", type: "link", path: `/forms-control/baseInput` },
              { title: "Checkbox & Radio", type: "link", path: `/forms-control/radioCheckbox` },
              { title: "Input Groups", type: "link", path: `/forms-control/inputGroup` },
              { title: "Mega Option", type: "link", path: `/forms-control/megaOptions` },
            ],
          },
          {
            title: "Form Widgets",
            type: "sub",
            children: [
              { title: "Date picker", type: "link", path: `/form-widget/datepicker` },
              { title: "Typeahead", type: "link", path: `/form-widget/typeahead` },

              { title: "Date Time Picker", type: "link", path: `/form-widget/datetimepicker` },
              { title: "Date Rangepicker", type: "link", path: `/form-widget/rangepicker` },
              { title: "TouchSpin", type: "link", path: `/form-widget/touchspin` },
              { title: "Select 2", type: "link", path: `/form-widget/select2` },
              { title: "Switch", type: "link", path: `/form-widget/switch` },
              { title: "ClipBoard", type: "link", path: `/form-widget/clipBoard` },
            ],
          },
          {
            title: "Form Layout",
            type: "sub",
            children: [
              { path: `/form-layout/formDefault`, title: "Form Default", type: "link" },
              { path: `/form-layout/formWizard`, title: "Form Wizard", type: "link" },
            ],
          },
        ],
      },
    ],
  },
  {
    menutitle: "Tables",
    Items: [
      {
        title: "Tables",
        icon: Server,
        type: "sub",
        active: false,
        children: [
          {
            title: "Reactstrap Tables",
            type: "sub",
            active: false,
            children: [
              { path: `/tables/basictable`, title: "Basic Tables", type: "link" },
              { path: `/tables/sizingtable`, title: "Sizing Tables", type: "link" },
              { path: `/tables/bordertable`, title: "Border Tables", type: "link" },
              { path: `/tables/stylingtable`, title: "Styling Tables", type: "link" },
            ],
          },
          { path: `/tables/datatable`, title: "Data Tables", type: "link" },
        ],
      },
    ],
  },

  {
    menutitle: "Ui-Kits",
    Items: [
      {
        title: "Ui-Kits",
        icon: Box,
        type: "sub",
        active: false,
        children: [
          { path: `/ui-kits/typography`, title: "Typography", type: "link" },
          { path: `/ui-kits/avatar`, title: "Avatars", type: "link" },
          { path: `/ui-kits/helperclass`, title: "Helper-Classes  ", type: "link" },
          { path: `/ui-kits/grid`, title: "Grid", type: "link" },
          { path: `/ui-kits/tagsandpills`, title: "Tag & Pills", type: "link" },
          { path: `/ui-kits/progress-bar`, title: "Progress", type: "link" },
          { path: `/ui-kits/modal`, title: "Modal", type: "link" },
          { path: `/ui-kits/alert`, title: "Alert", type: "link" },
          { path: `/ui-kits/popover`, title: "Popover", type: "link" },
          { path: `/ui-kits/tooltips`, title: "Tooltip", type: "link" },
          { path: `/ui-kits/spinner`, title: "Spinners", type: "link" },
          { path: `/ui-kits/dropdown`, title: "Dropdown ", type: "link" },
          { path: `/ui-kits/accordion`, title: "Accordion", type: "link" },
          {
            title: "Tabs",
            type: "sub",
            children: [
              { title: "Bootstrap Tabs", type: "link", path: `/ui-kits/tab-bootstrap` },
              { title: "Line Tabs", type: "link", path: `/ui-kits/tab-line` },
            ],
          },
          { path: `/ui-kits/shadow`, title: "Shadow", type: "link" },
          { path: `/ui-kits/list`, title: "List", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Bonus Ui",
    Items: [
      {
        title: "Bonus Ui",
        icon: FolderPlus,
        type: "sub",
        badge1: true,
        active: false,
        children: [
          { path: `/bonus-ui/scrollable`, title: "Scrollable ", type: "link" },
          { path: `/bonus-ui/bootstrap-notify`, title: "Bootstrap Notify ", type: "link" },
          { path: `/bonus-ui/treeview`, title: "Tree View", type: "link" },
          { path: `/bonus-ui/step`, title: "Step", type: "link" },
          { path: `/bonus-ui/rating`, title: "Rating", type: "link" },
          { path: `/bonus-ui/dropzone`, title: "Dropzone", type: "link" },
          { path: `/bonus-ui/tourComponent`, title: "Tour ", type: "link" },
          { path: `/bonus-ui/sweetAlert`, title: "SweetAlert ", type: "link" },
          { path: `/bonus-ui/carousel`, title: "Carousel", type: "link" },
          { path: `/bonus-ui/ribbons`, title: "Ribbons", type: "link" },
          { path: `/bonus-ui/pagination`, title: "Pagination", type: "link" },
          { path: `/bonus-ui/breadcrumb`, title: "Breadcrumb ", type: "link" },
          { path: `/bonus-ui/rangeSlider`, title: "Range Slider ", type: "link" },
          { path: `/bonus-ui/imageCropper`, title: "Image Cropper ", type: "link" },
          { path: `/bonus-ui/stickyNotes`, title: "Sticky ", type: "link" },
          { path: `/bonus-ui/dragNDropComp`, title: "Drag and Drop ", type: "link" },
          { path: `/bonus-ui/image-upload`, title: "Upload", type: "link" },
          { path: `/bonus-ui/card/basicCards`, title: "Basic Card ", type: "link" },
          { path: `/bonus-ui/card/creativeCards`, title: "Creative Card ", type: "link" },
          { path: `/bonus-ui/card/tabCard`, title: "Tabbed Card ", type: "link" },
          { path: `/bonus-ui/timelines/timeline1`, title: "Timeline", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Icons",
    Items: [
      {
        title: "Icons",
        icon: Command,
        type: "sub",
        active: false,
        children: [
          { path: `/icons/flagicon`, title: "Flag Icon ", type: "link" },
          { path: `/icons/fontawesome`, title: "Font Awesome", type: "link" },
          { path: `/icons/ico`, title: "Ico Icons", type: "link" },
          { path: `/icons/thimify`, title: "Themify Icons", type: "link" },
          { path: `/icons/feather`, title: "Feather Icons", type: "link" },
          { path: `/icons/wheater`, title: "Wheater Icons", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Buttons",
    Items: [
      {
        title: "Buttons",
        icon: Cloud,
        type: "sub",
        active: false,
        children: [
          { path: `/buttons/default-style`, bookmark: true, title: "Default Style ", type: "link" },
          { path: `/buttons/flat-style`, title: "Flat Style ", type: "link" },
          { path: `/buttons/edge-style`, title: "Edge Style ", type: "link" },
          { path: `/buttons/raised-style`, title: " Raised Style", type: "link" },
          { path: `/buttons/button-group `, title: "Button Group ", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Charts",
    Items: [
      {
        title: "Charts",
        icon: BarChart,
        type: "sub",
        active: false,
        children: [
          { path: `/charts/apex`, title: "Apex Charts ", type: "link" },
          { path: `/charts/google`, title: "Google Charts", type: "link" },
          { path: `/charts/chartjs`, title: "ChartJs Charts", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Sample Page",
    Items: [{ path: `/sample-page`, icon: FileText, title: "Sample Page", type: "link" }],
  },
  {
    menutitle: "Others",
    Items: [
      {
        title: "Others",
        icon: Layers,
        type: "sub",
        active: false,
        children: [
          {
            title: "Coming Soon",
            type: "sub",
            children: [
              { title: "Coming Sample", type: "link", path: `/pages/coming/comingsimple` },
              { title: "Coming with Bg-video", type: "link", path: `/pages/coming/comingbgvideo` },
              { title: "Coming with Bg-Image", type: "link", path: `/pages/coming/comingbgimage` },
            ],
          },
          {
            title: "Authentication",
            type: "sub",
            children: [
              { title: "Login Simple", type: "link", path: `/pages/authentication/login-simple` },
              { title: "Login With bg image", type: "link", path: `/pages/authentication/login-img` },
              { title: "Login with image two", type: "link", path: `/pages/authentication/login-bg-img` },
              { title: "Login with validation", type: "link", path: `/pages/authentication/login-validation` },
              { title: "Login with tooltip", type: "link", path: `/pages/authentication/login-tooltip` },
              { title: "Login with sweetaleart", type: "link", path: `/pages/authentication/login-sweetalert` },
              { title: "Register Simple", type: "link", path: `/pages/authentication/register-simpleimg` },
              { title: "Register with Bg image", type: "link", path: `/pages/authentication/register-bg-img` },
              { title: "Register with Bg Video", type: "link", path: `/pages/authentication/register-video` },
              { title: "Unlock User", type: "link", path: `/pages/authentication/unlock-user` },
              { title: "Forgot Password", type: "link", path: `/pages/authentication/forget-pwd` },
              { title: "Create Passward", type: "link", path: `/pages/authentication/create-pwd` },
              { title: "Maintenance", type: "link", path: `/pages/authentication/maintenance` },
            ],
          },
          {
            title: "Error",
            type: "sub",
            children: [
              { title: "Error Page 1", type: "link", path: `/pages/error/error-page1` },
              { title: "Error Page 2", type: "link", path: `/pages/error/error-page2` },
              { title: "Error Page 3", type: "link", path: `/pages/error/error-page3` },
              { title: "Error Page 4", type: "link", path: `/pages/error/error-page4` },
            ],
          },
        ],
      },
    ],
  },
  {
    menutitle: "Gallery",
    Items: [
      {
        title: "Gallery",
        icon: Image,
        type: "sub",
        active: false,
        children: [
          { path: `/gallery/imageGallery`, title: "Gallery Grid ", type: "link" },
          { path: `/gallery/imageWithDesc`, title: "Gallery Grid  Desc ", type: "link" },
          { path: `/gallery/mesonryGallery`, title: "Masonry Gallery", type: "link" },
          { path: `/gallery/mesonryDesc`, title: "Masonry With Desc", type: "link" },
          { path: `/gallery/imageHover`, title: "Hover Effect", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "Blog",
    Items: [
      {
        title: "Blog",
        icon: Film,
        type: "sub",
        active: false,
        children: [
          { path: `/blog/blogdetail`, title: "Blog Details", type: "link" },
          { path: `/blog/blogsingle`, title: "Blog Single", type: "link" },
          { path: `/blog/blogpost`, title: "Add Post", type: "link" },
        ],
      },
    ],
  },
  {
    menutitle: "FAQ",
    Items: [{ path: `/faq`, icon: HelpCircle, title: "FAQ", type: "link" }],
  },
  {
    Items: [
      {
        title: "Job Search",
        icon: Package,
        type: "sub",
        active: false,
        children: [
          { path: `/jobSearch/cardView`, title: "Cards View", type: "link" },
          { path: `/jobSearch/job-list`, title: "List View", type: "link" },
          { path: `/jobSearch/job-detail`, title: "Job Details", type: "link" },
          { path: `/jobSearch/job-apply`, title: "Apply", type: "link" },
        ],
      },
    ],
  },
  {
    Items: [
      {
        title: "Learning",
        icon: Radio,
        type: "sub",
        active: false,
        children: [
          { path: `/learning/learning-list`, title: "Learning List", type: "link" },
          { path: `/learning/learning-detail`, title: "Detail Course", type: "link" },
        ],
      },
    ],
  },
  {
    Items: [
      {
        title: "Maps",
        icon: Map,
        type: "sub",
        active: false,
        children: [{ path: `/mapsjs`, type: "link", title: "Maps Js" }],
      },
    ],
  },
  {
    Items: [
      {
        title: "Editor",
        icon: Edit,
        type: "sub",
        active: false,
        children: [
          { path: `/editor/ckEditor`, type: "link", title: "CK  Editor" },
          { path: `/editor/mdeEditor`, type: "link", title: "MDE Editor" },
          { path: `/editor/ace-code-editor`, type: "link", title: "ACE code Editor " },
        ],
      },
    ],
  },
  {
    Items: [
      {
        title: "Knowledgebase",
        icon: Sunrise,
        type: "sub",
        active: false,
        children: [
          { path: `/knowledgebase`, type: "link", title: "Knowledgebase" },
          { path: `/knowledgebase/knowledge-category`, type: "link", title: "Knowledge Category" },
          { path: `/knowledgebase/knowledge-details`, type: "link", title: "Knowledge details" },
        ],
      },
    ],
  },
  {
    menutitle: "Support Ticket",
    Items: [{ path: `/support-ticket`, icon: Users, type: "link", active: false, title: "Support Ticket" }],
  },
];
