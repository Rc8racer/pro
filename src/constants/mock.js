import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GroupIcon from '@mui/icons-material/Group';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import TextSnippetOutlinedIcon from '@mui/icons-material/TextSnippetOutlined';
import CropFreeOutlinedIcon from '@mui/icons-material/CropFreeOutlined';
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import PersonIcon from '@mui/icons-material/Person';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';

// Dashboard
export const dashboardChip = [
  {
    title: 'Total Items Sold',
    value: 1248,
    icon: <ShoppingCartIcon fontSize="medium" />,
    color: '#3b82f6',
  },
  {
    title: 'Active Clients',
    value: 156,
    icon: <GroupIcon fontSize="medium" />,
    color: '#8b5cf6',
  },
  {
    title: 'Total Invoices',
    value: 324,
    icon: <ReceiptLongIcon fontSize="medium" />,
    color: '#10b981',
  },
  {
    title: 'New Clients',
    value: 28,
    icon: <PeopleAltIcon fontSize="medium" />,
    color: '#f97316',
  },
];

const CashIcon = () => (
  <svg width="46" height="20" viewBox="0 0 46 33" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.36364 0H46V24.75H8.36364V0ZM27.1818 6.1875C28.8454 6.1875 30.4409 6.83939 31.6173 7.99978C32.7937 9.16016 33.4545 10.734 33.4545 12.375C33.4545 14.016 32.7937 15.5898 31.6173 16.7502C30.4409 17.9106 28.8454 18.5625 27.1818 18.5625C25.5182 18.5625 23.9227 17.9106 22.7463 16.7502C21.57 15.5898 20.9091 14.016 20.9091 12.375C20.9091 10.734 21.57 9.16016 22.7463 7.99978C23.9227 6.83939 25.5182 6.1875 27.1818 6.1875ZM16.7273 4.125C16.7273 5.21902 16.2867 6.26823 15.5024 7.04181C14.7182 7.8154 13.6545 8.25 12.5455 8.25V16.5C13.6545 16.5 14.7182 16.9346 15.5024 17.7082C16.2867 18.4818 16.7273 19.531 16.7273 20.625H37.6364C37.6364 19.531 38.0769 18.4818 38.8612 17.7082C39.6454 16.9346 40.7091 16.5 41.8182 16.5V8.25C40.7091 8.25 39.6454 7.8154 38.8612 7.04181C38.0769 6.26823 37.6364 5.21902 37.6364 4.125H16.7273ZM0 8.25H4.18182V28.875H37.6364V33H0V8.25Z" fill="#8A8DBA" />
  </svg>
);

const UpiIcon = () => (
  <svg width="28" height="20" viewBox="0 0 28 31" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.97 10.85C26.4931 13.3864 26.4931 17.3318 23.97 20.0091L25.3717 21.4182C28.8761 18.1773 28.8761 12.8227 25.3717 9.44091L23.97 10.85ZM22.428 12.4L21.0263 13.8091C21.7272 14.7955 21.7272 16.0636 21.0263 17.05L22.428 18.4591C24.1101 16.7682 24.1101 14.2318 22.428 12.4ZM16.821 0H2.8035C2.05997 0 1.34689 0.296915 0.821127 0.825426C0.295368 1.35394 0 2.07075 0 2.81818V28.1818C0 28.9292 0.295368 29.6461 0.821127 30.1746C1.34689 30.7031 2.05997 31 2.8035 31H16.821C17.5646 31 18.2776 30.7031 18.8034 30.1746C19.3292 29.6461 19.6245 28.9292 19.6245 28.1818V2.81818C19.6245 2.07075 19.3292 1.35394 18.8034 0.825426C18.2776 0.296915 17.5646 0 16.821 0ZM16.821 26.7727H2.8035V4.22727H16.821V26.7727Z" fill="#6B62E3" />
  </svg>
);

const CardIcon = () => (
  <svg width="48" height="20" viewBox="0 0 48 25" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.26087 4.16667C5.11304 4.16667 4.17391 3.22917 4.17391 2.08333C4.17391 0.9375 5.11304 0 6.26087 0H11.5617C10.8313 1.25 10.4348 2.6875 10.4348 4.16667H6.26087ZM10.4348 14.5833H4.17391C3.02609 14.5833 2.08696 13.6458 2.08696 12.5C2.08696 11.3542 3.02609 10.4167 4.17391 10.4167H10.4348V14.5833ZM2.08696 25C0.934957 25 0 24.0625 0 22.9167C0 21.7708 0.934957 20.8333 2.08696 20.8333H10.4348C10.4348 22.3125 10.8313 23.75 11.5617 25H2.08696ZM43.8261 0H18.7826C16.4661 0 14.6087 1.85417 14.6087 4.16667V20.8333C14.6087 23.1458 16.4661 25 18.7826 25H43.8261C46.1426 25 48 23.1458 48 20.8333V4.16667C48 1.85417 46.1426 0 43.8261 0ZM43.8261 4.16667V6.25H18.7826V4.16667H43.8261ZM18.7826 20.8333V12.5H43.8261V20.8333H18.7826Z" fill="#925AD4" />
  </svg>
);

export const dashboardPaymentData = [
  { id: 1, method: "Cash", amount: 3855, percent: 30, icon: <CashIcon />, color: "#64748b" },
  { id: 2, method: "UPI", amount: 5140, percent: 40, icon: <UpiIcon />, color: "#3b82f6" },
  { id: 3, method: "Card", amount: 3855, percent: 30, icon: <CardIcon />, color: "#8b5cf6" },
];

export const dashboardPieChartOption = {
  color: ['#16a34a', '#dc2626', '#ea580c'],
  // title: { text: 'Top Selling Products', left: 'center' },
  tooltip: { trigger: 'item' },
  series: [
    {
      type: 'pie',
      radius: '50%',
      data: [
        { value: 3, name: 'Rin ($5)' },
        { value: 3, name: 'Surf Excel ($3)' },
        { value: 2, name: 'Parle G ($1)' },
      ],
    },
  ],
};

export const dashboardBarChartOption = {
  daily: [
    { product: "Electronics", sales: 4250 },
    { product: "Clothing", sales: 3180 },
    { product: "Groceries", sales: 2890 },
    { product: "Home", sales: 2530 },
  ],
  weekly: [
    { day: "Mon", product: "Electronics", sales: 2400 },
    { day: "Tue", product: "Clothing", sales: 3100 },
    { day: "Wed", product: "Groceries", sales: 2850 },
    { day: "Thu", product: "Home", sales: 1950 },
    { day: "Fri", product: "Electronics", sales: 4200 },
    { day: "Sat", product: "Clothing", sales: 5100 },
    { day: "Sun", product: "Groceries", sales: 3800 },
  ],
  monthly: [
    { week: "Week 1", product: "Electronics", sales: 12400 },
    { week: "Week 2", product: "Clothing", sales: 10850 },
    { week: "Week 3", product: "Groceries", sales: 11200 },
    { week: "Week 4", product: "Home", sales: 9600 },
  ],
};

export const dashbaordColumns = [
  {
    Header: "Date",
    accessor: "invoiceDate",
  },
  {
    Header: "Invoice ID",
    accessor: "invoiceId",
    isLink: true
  },
  {
    Header: "Client Name",
    accessor: "clientName",
  },
  {
    Header: "Amount",
    accessor: "amount",
  },
  {
    Header: "Created By",
    accessor: "createdBy",
  },
  {
    Header: "Approved By",
    accessor: "approvedBy",
  },
  {
    Header: "Status",
    accessor: "status",
  },
];

export const dashbaordData = [
  {
    id: 1,
    invoiceId: "1024575",
    clientName: "Sarah Brown",
    amount: "$750.00",
    invoiceDate: "Mar 02, 2025",
    createdBy: "User 1",
    approvedBy: "Admin",
    status: "Paid",
  },
  {
    id: 2,
    invoiceId: "1024576",
    clientName: "John Smith",
    amount: "$50.00",
    invoiceDate: "Mar 05, 2025",
    createdBy: "User 1",
    approvedBy: "Admin",
    status: "Unpaid",
  },
  {
    id: 3,
    invoiceId: "1024577",
    clientName: "Mary Johnson",
    amount: "$600.00",
    invoiceDate: "Mar 18, 2025",
    createdBy: "User 2",
    approvedBy: "Admin",
    status: "Paid",
  },
  {
    id: 4,
    invoiceId: "1024578",
    clientName: "Michael Jones",
    amount: "$600.00",
    invoiceDate: "Mar 24, 2025",
    createdBy: "User 1",
    approvedBy: "Admin",
    status: "Cancelled",
  },
  {
    id: 5,
    invoiceId: "1024579",
    clientName: "James Miller",
    amount: "$100.00",
    invoiceDate: "Mar 30, 2025",
    createdBy: "User 3",
    approvedBy: "Admin",
    status: "Paid",
  }
];

//Product

export const productColumns = [
  {
    Header: "Code",
    accessor: "productCode",
    isLink: true
  },
  {
    Header: "Product",
    accessor: "productName",
  },
  {
    Header: "Brand Name",
    accessor: "productBrand",
  },
  {
    Header: "Category",
    accessor: "productCategory",
  },
  {
    Header: "Color",
    accessor: "productColor",
  },
  {
    Header: "Price (₹)",
    accessor: "productPrice",
  },
  {
    Header: "Created By",
    accessor: "createdBy",
  },
  {
    Header: "Created On",
    accessor: "createdOn",
  },
  {
    Header: "Availability",
    accessor: "availability",
  },
];

export const productData = [
  { id: 1, productCode: "12345", productName: "Instant Noodles", productBrand: "Maggi", productCategory: "Food", productColor: "Yellow", productPrice: "₹430", createdBy: "Admin", createdOn: "Jan 10, 2025", availability: "In stock" },
  { id: 2, productCode: "12346", productName: "T-shirt", productBrand: "Puma", productCategory: "Clothing", productColor: "Green", productPrice: "₹257", createdBy: "Admin", createdOn: "Jan 11, 2025", availability: "Out of stock" },
  { id: 3, productCode: "12347", productName: "Beverage", productBrand: "Red Bull", productCategory: "Food", productColor: "Blue", productPrice: "₹405", createdBy: "Admin", createdOn: "Jan 27, 2025", availability: "In stock" },
  { id: 4, productCode: "12348", productName: "Smart Phone", productBrand: "One Plus", productCategory: "Electronics", productColor: "Brown", productPrice: "₹502", createdBy: "User 1", createdOn: "Feb 02, 2025", availability: "In stock" },
  { id: 5, productCode: "12349", productName: "Sash", productBrand: "ZNX", productCategory: "Food", productColor: "Light Brown", productPrice: "₹530", createdBy: "User 2", createdOn: "Feb 15, 2025", availability: "In stock" },
  { id: 6, productCode: "12350", productName: "Purse", productBrand: "Lawman", productCategory: "Clothing", productColor: "Blue", productPrice: "₹605", createdBy: "Admin", createdOn: "Feb 18, 2025", availability: "Out of stock" },
  { id: 7, productCode: "12351", productName: "Earring", productBrand: "XYZ", productCategory: "Jewellery", productColor: "Blue", productPrice: "₹408", createdBy: "User 3", createdOn: "Feb 22, 2025", availability: "In stock" },
  { id: 8, productCode: "12352", productName: "Scrub", productBrand: "Scotch Brite", productCategory: "Essentials", productColor: "Green", productPrice: "₹359", createdBy: "Admin", createdOn: "Feb 25, 2025", availability: "In stock" },
  { id: 9, productCode: "12353", productName: "Smart Watch", productBrand: "Fire Boult", productCategory: "Electronics", productColor: "Red", productPrice: "₹205", createdBy: "Admin", createdOn: "Feb 27, 2025", availability: "In stock" },
  { id: 10, productCode: "12354", productName: "Purse", productBrand: "Lawman", productCategory: "Clothing", productColor: "Blue", productPrice: "₹605", createdBy: "Admin", createdOn: "Mar 01, 2025", availability: "Out of stock" },
  { id: 11, productCode: "12355", productName: "Earring", productBrand: "XYZ", productCategory: "Jewellery", productColor: "Blue", productPrice: "₹408", createdBy: "User 1", createdOn: "Mar 07, 2024", availability: "In stock" },
  { id: 12, productCode: "12356", productName: "Scrub", productBrand: "Scotch Brite", productCategory: "Essentials", productColor: "Green", productPrice: "₹359", createdBy: "Admin", createdOn: "Mar 12, 2025", availability: "Low stock" },
  { id: 13, productCode: "12357", productName: "Smart Watch", productBrand: "Fire Boult", productCategory: "Electronics", productColor: "Red", productPrice: "₹205", createdBy: "Admin", createdOn: "Mar 13, 2025", availability: "In stock" },
];

//Employee Attendance
export const employeeAttendanceData = [
  {
    empId: "001",
    firstName: "John",
    lastName: "Doe",
    role: "Cashier",
    email: "john.d@spm.com",
    phone: "(555) 123-4567",
    attendance: "Present",
    inTime: "10:00 AM",
    outTime: "07:10 PM",
    totalHours: "8h 10m",
  },
  {
    empId: "002",
    firstName: "Jane",
    lastName: "Smith",
    role: "Stock Clerk",
    email: "jane.s@spm.com",
    phone: "(555) 987-6543",
    attendance: "Present",
    inTime: "10:00 AM",
    outTime: "07:10 PM",
    totalHours: "8h 10m",
  },
  {
    empId: "003",
    firstName: "Emily",
    lastName: "Johnson",
    role: "Store Manager",
    email: "emily.j@spm.com",
    phone: "(555) 555-1234",
    attendance: "Present",
    inTime: "10:00 AM",
    outTime: "07:10 PM",
    totalHours: "8h 10m",
  },
  {
    empId: "004",
    firstName: "Michael",
    lastName: "Brown",
    role: "Service Rep",
    email: "michael.b@spm.com",
    phone: "(555) 234-5678",
    attendance: "Present",
    inTime: "10:00 AM",
    outTime: "07:10 PM",
    totalHours: "8h 10m",
  },
  {
    empId: "005",
    firstName: "Sarah",
    lastName: "Wilson",
    role: "Deli Associate",
    email: "sarah.w@spm.com",
    phone: "(555) 765-4321",
    attendance: "Absent",
    inTime: "N/A",
    outTime: "N/A",
    totalHours: "N/A",
  },
  {
    empId: "006",
    firstName: "David",
    lastName: "Taylor",
    role: "Cleaner",
    email: "david.t@spm.com",
    phone: "(555) 321-9876",
    attendance: "Present",
    inTime: "10:00 AM",
    outTime: "07:10 PM",
    totalHours: "8h 10m",
  },
  {
    empId: "007",
    firstName: "Lucy",
    lastName: "Davis",
    role: "Bakery Associate",
    email: "lucy.d@spm.com",
    phone: "(555) 654-3210",
    attendance: "Absent",
    inTime: "N/A",
    outTime: "N/A",
    totalHours: "N/A",
  },
  {
    empId: "008",
    firstName: "James",
    lastName: "Garcia",
    role: "Produce Associate",
    email: "james.g@spm.com",
    phone: "(555) 876-5432",
    attendance: "Present",
    inTime: "10:00 AM",
    outTime: "07:10 PM",
    totalHours: "8h 10m",
  },
];

export const employeeAttendanceConfig = {
  headerField: "firstName",
  fields: [
    { key: "empId", label: "Emp Id" },
    { key: "lastName", label: "Last Name" },
    { key: "role", label: "Role" },
    { key: "email", label: "Email", span: 2 },
    { key: "phone", label: "Phone Number" },
    { key: "attendance", label: "Attendance", renderer: "attendance" },
    { key: "inTime", label: "In Time" },
    { key: "outTime", label: "Out Time" },
    { key: "totalHours", label: "Total Hours" },
  ],
  actions: ["view", "edit"],
  toolbar: {
    enabled: true,
    config: {
      datePicker: {
        show: true,
        label: "Pick Date",
        onChange: (date) => console.log("Selected:", date),
      },
      columnManager: {
        enabled: true,
        exclude: ["id"],
      },
      filters: {
        enabled: true,
        onClick: () => console.log("Filter Clicked"),
      },
      export: {
        enabled: true,
        options: [
          { label: "CSV Export", value: "csv" },
          { label: "Excel Export", value: "excel" },
        ],
        onExport: (type, data) => console.log("Export:", type, data),
      },
    }
  },
  pagination: {
    serverSide: false,       // true => API based
    page: 1,
    pageSize: 7,
    totalPages: 10,          // only used in serverSide = true
    onPageChange: (page, pageSize) => console.log("Page:", page, pageSize),
  },
};

//Employee
export const employeeColumns = [
  { Header: "Emp Id", accessor: "id", isLink: true },
  { Header: "First Name", accessor: "firstName" },
  { Header: "Last Name", accessor: "lastName" },
  { Header: "Role", accessor: "role" },
  { Header: "Joined Date", accessor: "joinedDate" },
  { Header: "Email", accessor: "email" },
  { Header: "Phone Number", accessor: "phoneNumber" },
  { Header: "Alternate Number", accessor: "alternatePhoneNumber" },
  { Header: "Blood Group", accessor: "bloodGroup" },
];

export const employeeData = [
  { id: 1, empId: "001", firstName: "John", lastName: "Doe", role: "Cashier", joinedDate: "Feb 15, 2023", email: "john.doe@spm.com", phone: "(555) 123-4567", alternate: "(555) 123-4568", bloodGroup: "O+" },
  { id: 2, empId: "002", firstName: "Jane", lastName: "Smith", role: "Stock Clerk", joinedDate: "Jun 10, 2022", email: "jane.smith@spm.com", phone: "(555) 987-6543", alternate: "(555) 987-6544", bloodGroup: "A-" },
  { id: 3, empId: "003", firstName: "Emily", lastName: "Johnson", role: "Store Manager", joinedDate: "Aug 25, 2020", email: "emily.johnson@spm.com", phone: "(555) 555-1234", alternate: "(555) 555-1235", bloodGroup: "B+" },
  { id: 4, empId: "004", firstName: "Michael", lastName: "Brown", role: "Service Rep", joinedDate: "Apr 1, 2021", email: "michael.brown@spm.com", phone: "(555) 234-5678", alternate: "(555) 234-5679", bloodGroup: "AB-" },
  { id: 5, empId: "005", firstName: "Sarah", lastName: "Wilson", role: "Deli Associate", joinedDate: "Jan 30, 2023", email: "sarah.wilson@spm.com", phone: "(555) 765-4321", alternate: "(555) 765-4322", bloodGroup: "B-" },
  { id: 6, empId: "006", firstName: "David", lastName: "Taylor", role: "Cleaner", joinedDate: "Nov 10, 2022", email: "david.taylor@spm.com", phone: "(555) 321-9876", alternate: "(555) 321-9877", bloodGroup: "A+" },
  { id: 7, empId: "007", firstName: "Lucy", lastName: "Davis", role: "Bakery Associate", joinedDate: "Jul 5, 2021", email: "lucy.davis@spm.com", phone: "(555) 654-3210", alternate: "(555) 654-3211", bloodGroup: "B-" },
  { id: 8, empId: "008", firstName: "James", lastName: "Garcia", role: "Produce Associate", joinedDate: "Sep 20, 2022", email: "james.garcia@spm.com", phone: "(555) 876-5432", alternate: "(555) 876-5433", bloodGroup: "O-" },
  { id: 9, empId: "009", firstName: "Robert", lastName: "Clark", role: "Night Supervisor", joinedDate: "Nov 1, 2020", email: "robert.clark@spm.com", phone: "(555) 543-2109", alternate: "(555) 543-2108", bloodGroup: "AB+" },
  { id: 10, empId: "010", firstName: "Natalie", lastName: "Green", role: "Inventory Manager", joinedDate: "Jan 12, 2019", email: "natalie.green@spm.com", phone: "(555) 432-1098", alternate: "(555) 432-1099", bloodGroup: "O-" },
  { id: 11, empId: "011", firstName: "Thomas", lastName: "King", role: "Loss Prevention", joinedDate: "Sep 15, 2021", email: "thomas.king@spm.com", phone: "(555) 555-6789", alternate: "(555) 555-6788", bloodGroup: "AB+" },
  { id: 12, empId: "012", firstName: "Olivia", lastName: "White", role: "Cashier", joinedDate: "Dec 8, 2021", email: "olivia.white@spm.com", phone: "(555) 234-5670", alternate: "(555) 234-5671", bloodGroup: "B+" },
  { id: 13, empId: "013", firstName: "Daniel", lastName: "Harris", role: "Deli Associate", joinedDate: "Nov 23, 2022", email: "daniel.harris@spm.com", phone: "(555) 654-7890", alternate: "(555) 654-7891", bloodGroup: "O-" },
];

//Invoice
export const invoiceChip = [
  {
    title: 'Invoice Sent',
    value: 25,
    icon: <TextSnippetOutlinedIcon fontSize="medium" />,
    color: '#116AEF',
  },
  {
    title: 'Paid Invoice',
    value: 40,
    icon: <TextSnippetOutlinedIcon fontSize="medium" />,
    color: '#925AD4',
  },
  {
    title: 'Unpaid Invoice',
    value: 20,
    icon: <TextSnippetOutlinedIcon fontSize="medium" />,
    color: '#6B62E3',
  },
  {
    title: 'Cancelled Invoice',
    value: 5,
    icon: <TextSnippetOutlinedIcon fontSize="medium" />,
    color: '#8A8DBA',
  },
];

export const invoiceColumns = [
  {
    Header: "Invoice ID",
    accessor: "invoiceId",
    isLink: true
  },
  {
    Header: "Client Name",
    accessor: "clientName",
  },
  {
    Header: "Amount",
    accessor: "amount",
  },
  {
    Header: "Invoice Date",
    accessor: "invoiceDate",
  },
  {
    Header: "Created By",
    accessor: "createdBy",
  },
  {
    Header: "Approved By",
    accessor: "approvedBy",
  },
  {
    Header: "Status",
    accessor: "status",
  },
];

export const invoiceData = [
  {
    id: 1,
    invoiceId: "1024575",
    clientName: "Sarah Brown",
    amount: "$750.00",
    invoiceDate: "Mar 02, 2025",
    createdBy: "User 1",
    approvedBy: "Admin",
    status: "Paid",
  },
  {
    id: 2,
    invoiceId: "1024576",
    clientName: "John Smith",
    amount: "$50.00",
    invoiceDate: "Mar 05, 2025",
    createdBy: "User 1",
    approvedBy: "Admin",
    status: "Unpaid",
  },
  {
    id: 3,
    invoiceId: "1024577",
    clientName: "Mary Johnson",
    amount: "$600.00",
    invoiceDate: "Mar 18, 2025",
    createdBy: "User 2",
    approvedBy: "Admin",
    status: "Paid",
  },
  {
    id: 4,
    invoiceId: "1024578",
    clientName: "Michael Jones",
    amount: "$600.00",
    invoiceDate: "Mar 24, 2025",
    createdBy: "User 1",
    approvedBy: "Admin",
    status: "Cancelled",
  },
  {
    id: 5,
    invoiceId: "1024579",
    clientName: "James Miller",
    amount: "$100.00",
    invoiceDate: "Mar 30, 2025",
    createdBy: "User 3",
    approvedBy: "Admin",
    status: "Paid",
  },
  {
    id: 6,
    invoiceId: "1024576",
    clientName: "Emily Davis",
    amount: "$150.00",
    invoiceDate: "Apr 05, 2025",
    createdBy: "User 3",
    approvedBy: "Admin",
    status: "Unpaid",
  },
  {
    id: 7,
    invoiceId: "1024575",
    clientName: "Robert Moore",
    amount: "$650.00",
    invoiceDate: "Apr 10, 2025",
    createdBy: "User 2",
    approvedBy: "Admin",
    status: "Paid",
  },
  {
    id: 8,
    invoiceId: "1024577",
    clientName: "Olivia Wilson",
    amount: "$780.00",
    invoiceDate: "Apr 12, 2025",
    createdBy: "User 1",
    approvedBy: "Admin",
    status: "Paid",
  },
];

//Purchases
export const purchaseData = [
  {
    vendor: "Fresh Farms",
    orders: [
      {
        poId: "PO12345",
        product: "Apples",
        quantity: 100,
        unitPrice: 1.0,
        total: 100.0,
        purchaseDate: "Jan 08, 2025",
        deliveryDate: "Jan 10, 2025",
        status: "Paid",
      },
      {
        poId: "PO12349",
        product: "Bananas",
        quantity: 120,
        unitPrice: 2.0,
        total: 240.0,
        purchaseDate: "Feb 10, 2025",
        deliveryDate: "Feb 15, 2025",
        status: "Paid",
      },
    ],
  },
  {
    vendor: "Dairy Delight",
    orders: [
      {
        poId: "PO12346",
        product: "Milk (1L)",
        quantity: 200,
        unitPrice: 0.8,
        total: 160.0,
        purchaseDate: "Jan 05, 2025",
        deliveryDate: "Jan 11, 2025",
        status: "Unpaid",
      },
    ],
  },
];

export const purchaseColumns = [
  { Header: "PO ID", accessor: "poId" },
  { Header: "Product Name", accessor: "product" },
  { Header: "Quantity", accessor: "quantity" },
  {
    Header: "Unit Price ($)",
    accessor: "unitPrice",
    Cell: ({ value }) => value && `$${value.toFixed(2)}`,
  },
  {
    Header: "Total Price ($)",
    accessor: "total",
    Cell: ({ value }) => value && `$${value.toFixed(2)}`,
  },
  { Header: "Purchase Date", accessor: "purchaseDate" },
  { Header: "Delivery Date", accessor: "deliveryDate" },
  {
    Header: "Payment Status",
    accessor: "status",
    Cell: ({ row, value }) => {
      // ✅ Check if this row is vendor group (has children)
      if (row.original?.children) {
        return null; // don't render badge for parent row
      }

      if (!value) return null;

      const isPaid = value.toLowerCase() === "paid";

      return (
        <span
          className={`px-2 py-1 rounded-xl text-xs font-medium ${isPaid ? "bg-green-100 text-green-800 border border-green-800" : "bg-red-100 text-red-800 border border-red-800"
            }`}
        >
          {value}
        </span>
      );
    }
  },
];

//Reports
export const reportsChip = [
    {
        title: 'TotalPurchases',
        value: '$7020.00',
        icon: <ShoppingCartIcon fontSize="medium" />,
        color: '#dc2626',
    },
    {
        title: 'Total Sales',
        value: '$9504.00',
        icon: <AttachMoneyOutlinedIcon fontSize="medium" />,
        color: '#ea580c',
    },
    {
        title: 'Total Bills',
        value: 3750,
        icon: <TextSnippetOutlinedIcon fontSize="medium" />,
        color: '#16a34a',
    },
    {
        title: 'Total Items Sold',
        value: 38500,
        icon: <AttachMoneyOutlinedIcon fontSize="medium" />,
        color: '#2563eb',
    },
];

export const reportsSalesColumns = [
  { Header: "Date", accessor: "date" },
  { Header: "Items Bought ($)", accessor: "itemsBought" },
  { Header: "Items Sold ($)", accessor: "itemsSold" },
  { Header: "Profit ($)", accessor: "profit" },
  { Header: "No. of Bills", accessor: "bills" },
  { Header: "No. of Items Sold", accessor: "itemsSoldCount" },
];

export const reportsSalesData = [
  { id: 1, date: "Mar 01, 2025", itemsBought: "$216.00", itemsSold: "$294.00", profit: "$78.00", bills: 120, itemsSoldCount: 1250 },
  { id: 2, date: "Mar 02, 2025", itemsBought: "$180.00", itemsSold: "$264.00", profit: "$84.00", bills: 135, itemsSoldCount: 1100 },
  { id: 3, date: "Mar 03, 2025", itemsBought: "$240.00", itemsSold: "$312.00", profit: "$72.00", bills: 128, itemsSoldCount: 1350 },
  { id: 4, date: "Mar 04, 2025", itemsBought: "$234.00", itemsSold: "$303.60", profit: "$69.60", bills: 105, itemsSoldCount: 1300 },
  { id: 5, date: "Mar 05, 2025", itemsBought: "$252.00", itemsSold: "$326.40", profit: "$74.40", bills: 121, itemsSoldCount: 1400 },
  { id: 6, date: "Mar 06, 2025", itemsBought: "$224.40", itemsSold: "$301.20", profit: "$76.80", bills: 122, itemsSoldCount: 1100 },
  { id: 7, date: "Mar 07, 2025", itemsBought: "$216.00", itemsSold: "$294.00", profit: "$78.00", bills: 130, itemsSoldCount: 1300 },
  { id: 8, date: "Mar 08, 2025", itemsBought: "$240.00", itemsSold: "$312.00", profit: "$72.00", bills: 135, itemsSoldCount: 1250 },
  { id: 9, date: "Mar 09, 2025", itemsBought: "$180.00", itemsSold: "$264.00", profit: "$84.00", bills: 105, itemsSoldCount: 1400 },
  { id: 10, date: "Mar 10, 2025", itemsBought: "$210.00", itemsSold: "$285.00", profit: "$75.00", bills: 118, itemsSoldCount: 1200 },
  { id: 11, date: "Mar 11, 2025", itemsBought: "$198.00", itemsSold: "$270.00", profit: "$72.00", bills: 110, itemsSoldCount: 1150 },
  { id: 12, date: "Mar 12, 2025", itemsBought: "$260.00", itemsSold: "$338.00", profit: "$78.00", bills: 140, itemsSoldCount: 1450 },
  { id: 13, date: "Mar 13, 2025", itemsBought: "$225.00", itemsSold: "$306.00", profit: "$81.00", bills: 125, itemsSoldCount: 1320 },
];

// export const reportsDonutChartOption = {
//     color: ['#9C27B0', '#BA68C8', '#9575CD'], // custom colors
//     tooltip: { trigger: 'item' },
//     series: [
//         {
//             type: 'pie',
//             radius: ['40%', '70%'], // 🔑 inner 40%, outer 70% → donut
//             avoidLabelOverlap: false,
//             label: {
//                 show: true,
//                 position: 'outside',
//             },
//             labelLine: {
//                 show: true,
//             },
//             data: [
//                 { value: 4, name: 'Garbage Can ($4)' },
//                 { value: 5, name: 'Polish Remover ($5)' },
//                 { value: 1, name: 'Bottle Gourd ($1)' },
//             ],
//         },
//     ],
// };

//Role

export const roleColumns = [
  { Header: "Role Id", accessor: "roleCode", isLink: true },
  { Header: "Role Name", accessor: "roleName" },
  { Header: "Role Type", accessor: "roleType" },
  { Header: "Created By", accessor: "createdBy" },
  { Header: "Created On", accessor: "createdOn" },
  { Header: "Last Modified On", accessor: "lastModifiedOn" },
];

export const roleData = [
  { id: 1, roleCode: "001", roleName: "Admin", roleType: "System", createdBy: "System", createdOn: "Feb 15, 2023", lastModifiedOn: "Feb 15, 2023" },
  { id: 2, roleCode: "002", roleName: "Cashier", roleType: "Custom", createdBy: "Admin", createdOn: "Jun 10, 2022", lastModifiedOn: "Jun 10, 2022" },
  { id: 3, roleCode: "003", roleName: "Inventory Manager", roleType: "Custom", createdBy: "Admin", createdOn: "Aug 25, 2020", lastModifiedOn: "Aug 25, 2020" },
  { id: 4, roleCode: "004", roleName: "HR", roleType: "System", createdBy: "Admin", createdOn: "Apr 1, 2021", lastModifiedOn: "Apr 1, 2021" },
  { id: 5, roleCode: "005", roleName: "Read Only", roleType: "Custom", createdBy: "Admin", createdOn: "Jan 30, 2023", lastModifiedOn: "Jan 30, 2023" },
  { id: 6, roleCode: "006", roleName: "Billing Assistant", roleType: "Custom", createdBy: "HR", createdOn: "Nov 10, 2020", lastModifiedOn: "Nov 10, 2020" },
  { id: 7, roleCode: "007", roleName: "Stock Checker", roleType: "Custom", createdBy: "Inventory", createdOn: "Jul 5, 2021", lastModifiedOn: "Jul 5, 2021" },
  { id: 8, roleCode: "008", roleName: "Supervisor", roleType: "System", createdBy: "Admin", createdOn: "Sep 20, 2022", lastModifiedOn: "Sep 20, 2022" },
  { id: 9, roleCode: "009", roleName: "Product Manager", roleType: "Custom", createdBy: "Admin", createdOn: "Nov 1, 2020", lastModifiedOn: "Nov 1, 2020" },
  { id: 10, roleCode: "010", roleName: "Accountant", roleType: "Custom", createdBy: "Admin", createdOn: "Jan 12, 2019", lastModifiedOn: "Jan 12, 2019" },
  { id: 11, roleCode: "011", roleName: "Store Executive", roleType: "System", createdBy: "Admin", createdOn: "Sep 15, 2021", lastModifiedOn: "Sep 15, 2021" },
  { id: 12, roleCode: "012", roleName: "IT Support", roleType: "System", createdBy: "System", createdOn: "Dec 8, 2021", lastModifiedOn: "Dec 8, 2021" },
  { id: 13, roleCode: "013", roleName: "Operations Head", roleType: "System", createdBy: "System", createdOn: "Nov 23, 2022", lastModifiedOn: "Nov 23, 2022" },
];

//Stocks
export const stockColumns = [
  { Header: "Stock ID", accessor: "stockId" },
  { Header: "Product Name", accessor: "productName" },
  { Header: "Barcode", accessor: "barcode" },
  { Header: "Quantity", accessor: "quantity" },
  { Header: "Purchase Price", accessor: "purchasePrice" },
  { Header: "Selling Price ($)", accessor: "sellingPrice" },
  { Header: "Current Stock", accessor: "currentStock" },
  { Header: "Last Restock Date", accessor: "lastRestockDate" },
  // { Header: "Stock Availability", accessor: "stockAvailability" },
];

export const stockData = [
  { id: 1, stockId: "101", productName: "Apple", barcode: "1234567890", quantity: "1kg", purchasePrice: "$1.00", sellingPrice: "$1.50", currentStock: 50, lastRestockDate: "Jan 10, 2025", stockAvailability: "In stock" },
  { id: 2, stockId: "102", productName: "Milk", barcode: "9876543210", quantity: "1L", purchasePrice: "$0.80", sellingPrice: "$1.20", currentStock: 30, lastRestockDate: "Jan 11, 2025", stockAvailability: "Out of stock" },
  { id: 3, stockId: "103", productName: "Rice", barcode: "1122334455", quantity: "5kg", purchasePrice: "$6.00", sellingPrice: "$8.00", currentStock: 20, lastRestockDate: "Jan 27, 2025", stockAvailability: "In stock" },
  { id: 4, stockId: "104", productName: "Bread Loaf", barcode: "5566778899", quantity: "1 pc", purchasePrice: "$1.00", sellingPrice: "$1.50", currentStock: 40, lastRestockDate: "Feb 02, 2025", stockAvailability: "In stock" },
  { id: 5, stockId: "105", productName: "Eggs", barcode: "6677889900", quantity: "12 pcs", purchasePrice: "$2.00", sellingPrice: "$3.00", currentStock: 25, lastRestockDate: "Feb 15, 2025", stockAvailability: "In stock" },
  { id: 6, stockId: "106", productName: "Banana", barcode: "2233445566", quantity: "1 Dozen", purchasePrice: "$1.20", sellingPrice: "$1.80", currentStock: 35, lastRestockDate: "Feb 18, 2025", stockAvailability: "Out of stock" },
  { id: 7, stockId: "107", productName: "Sugar", barcode: "7788990011", quantity: "1kg", purchasePrice: "$1.50", sellingPrice: "$2.00", currentStock: 45, lastRestockDate: "Feb 22, 2025", stockAvailability: "In stock" },
  { id: 8, stockId: "108", productName: "Salt", barcode: "3344556677", quantity: "1kg", purchasePrice: "$0.60", sellingPrice: "$1.00", currentStock: 80, lastRestockDate: "Feb 25, 2025", stockAvailability: "In stock" },
  { id: 9, stockId: "109", productName: "Cooking Oil", barcode: "4455667788", quantity: "1L", purchasePrice: "$3.50", sellingPrice: "$5.00", currentStock: 15, lastRestockDate: "Feb 27, 2025", stockAvailability: "In stock" },
  { id: 10, stockId: "110", productName: "Detergent", barcode: "9988776655", quantity: "1kg", purchasePrice: "$4.00", sellingPrice: "$6.00", currentStock: 10, lastRestockDate: "Mar 01, 2025", stockAvailability: "Out of stock" },
  { id: 11, stockId: "111", productName: "Tea", barcode: "8899001122", quantity: "500g", purchasePrice: "$3.00", sellingPrice: "$4.50", currentStock: 20, lastRestockDate: "Mar 07, 2024", stockAvailability: "In stock" },
  { id: 12, stockId: "112", productName: "Onion", barcode: "5566443322", quantity: "1kg", purchasePrice: "$0.80", sellingPrice: "$1.20", currentStock: 60, lastRestockDate: "Mar 12, 2025", stockAvailability: "Low stock" },
  { id: 13, stockId: "113", productName: "Tomato", barcode: "6677554433", quantity: "1kg", purchasePrice: "$1.00", sellingPrice: "$1.50", currentStock: 55, lastRestockDate: "Mar 13, 2025", stockAvailability: "In stock" },
];

//Add Forms
export const stockFields = [
  { type: "input", name: "stockId", label: "Stock Id", required: true, placeholder: "Enter Stock Id" },
  { type: "input", name: "productName", label: "Product Name", required: true, placeholder: "Enter Product Name" },
  { type: "input", name: "barcode", label: "Barcode", required: true, placeholder: "Add barcode", icon: <CropFreeOutlinedIcon /> },
  { type: "input", name: "quantity", label: "Quantity", required: true, placeholder: "Enter Quantity" },
  { type: "input", name: "purchasePrice", label: "Purchase Price", required: true, placeholder: "Enter Price" },
  { type: "input", name: "sellingPrice", label: "Selling Price", required: true, placeholder: "Enter Price" },
  { type: "input", name: "currentStock", label: "Current Stock", required: true, placeholder: "Enter current stock" },
  { type: "date", name: "lastRestockDate", label: "Last Restock Date", required: true, placeholder: "Select Date" },
  { type: "textarea", name: "stockDescription", label: "Stock Description", required: true, placeholder: "Enter Description" },
];

export const invoiceFields = [
  { type: "input", name: "invoiceId", label: "Invoice Id", required: true, placeholder: "Enter Invoice Id" },
  { type: "input", name: "clientName", label: "Client Name", required: true, placeholder: "Enter Client Name" },
  { type: "input", name: "amount", label: "Amount ($)", required: true, placeholder: "Enter Amount" },
  { type: "date", name: "invoiceDate", label: "Invoice Date", required: true, placeholder: "Select Date" },
  { type: "input", name: "createdBy", label: "Created By", required: true, placeholder: "Enter Creator" },
  { type: "input", name: "approvedBy", label: "Approved By", required: true, placeholder: "Enter Approver" },
  {
    type: "dropdown",
    name: "paymentStatus",
    label: "Payment Status",
    required: true,
    options: [
      { label: "Pending", value: "pending" },
      { label: "Paid", value: "paid" },
      { label: "Overdue", value: "overdue" }
    ]
  },
  { type: "textarea", name: "description", label: "Invoice Description", required: true, placeholder: "Enter Description" },
];

export const productFields = [
  { type: "input", name: "product_code", label: "Product Code", required: true, placeholder: "Enter Product Code" },
  { type: "input", name: "product_name", label: "Product Name", required: true, placeholder: "Enter Product Name" },
  { type: "dropdown", name: "product_brand", label: "Product Brand", required: true, icon: <HelpOutlineIcon />, options: [
      { label: "Apple", value: "apple" },
      { label: "Samsung", value: "samsung" }
    ]
  },
  { type: "dropdown", name: "product_category", label: "Product Category", required: true, icon: <HelpOutlineIcon />, options: [
      { label: "Electronics", value: "electronics" },
      { label: "Fashion", value: "fashion" }
    ]
  },
  { type: "input", name: "product_price", label: "Product Price", required: true, placeholder: "Enter Price" },
  { type: "dropdown", name: "product_color", label: "Product Color", required: true, icon: <HelpOutlineIcon />, options: [
      { label: "Red", value: "red" },
      { label: "Black", value: "black" }
    ]
  },
  { type: "file", name: "product_thumbnail_image", label: "Product Thumbnail Image", required: true },
  { type: "file", name: "product_sub_images", label: "Product Sub Images", required: true, multiple: true },
  { type: "textarea", name: "product_description", label: "Product Description", required: true, placeholder: "Enter Description" },
];

export const purchaseFields = [
  { type: "input", name: "poId", label: "PO Id", required: true, placeholder: "Enter Purchase Order Code" },
  { type: "input", name: "vendorName", label: "Vendor Name", required: true, placeholder: "Enter Vendor Name" },
  { type: "input", name: "productName", label: "Product Name", required: true, placeholder: "Enter Product Name" },
  { type: "input", name: "quantity", label: "Quantity", required: true, placeholder: "Enter Quantity" },
  { type: "input", name: "unitPrice", label: "Unit Price ($)", required: true, placeholder: "Enter Price" },
  { type: "input", name: "totalPrice", label: "Total Price ($)", required: true, placeholder: "Enter Price" },
  { type: "date", name: "purchaseDate", label: "Purchase Date", required: true, placeholder: "Select Date" },
  { type: "date", name: "deliveryDate", label: "Delivery Date", required: true, placeholder: "Select Date" },
  { type: "textarea", name: "description", label: "Purchase Description", required: true, placeholder: "Enter Description" },
];

export const roleFields = [
  { type: "input", name: "roleCode", label: "Role Code", required: true, placeholder: "Enter Role Code" },
  { type: "input", name: "roleName", label: "Role Name", required: true, placeholder: "Enter Role Name" },
  { 
    type: "dropdown", 
    name: "createdBy", 
    label: "Created By", 
    required: false, 
    options: [
      { label: "Admin", value: "admin" },
      { label: "Manager", value: "manager" },
      { label: "User", value: "user" }
    ]
  },
  { 
    type: "dropdown", 
    name: "roleType", 
    label: "Role Type", 
    required: false, 
    options: [
      { label: "System", value: "system" },
      { label: "Custom", value: "custom" }
    ]
  },
  { 
    type: "textarea", 
    name: "roleDescription", 
    label: "Role Description", 
    required: true, 
    placeholder: "Enter Description" 
  },
];

export const employeeFields = [
  { type: "input", name: "firstName", label: "First Name", required: true, placeholder: "Enter First Name" },
  { type: "input", name: "lastName", label: "Last Name", required: true, placeholder: "Enter Last Name" },
  { 
    type: "dropdown", 
    name: "role", 
    label: "Role", 
    required: true, 
    options: [
      { label: "Developer", value: "developer" },
      { label: "Designer", value: "designer" },
      { label: "Manager", value: "manager" },
      { label: "HR", value: "hr" }
    ]
  },
  { type: "input", name: "email", label: "Email", required: true, placeholder: "Enter Email" },
  { type: "input", name: "phoneNumber", label: "Phone Number", required: true, placeholder: "Enter Phone Number" },
  { type: "input", name: "altPhoneNumber", label: "Alternate Phone Number", required: true, placeholder: "Enter Alternate Phone Number" },
  { type: "input", name: "addressLine1", label: "Address Line 1", required: true, placeholder: "Enter Address Line 1" },
  { type: "input", name: "addressLine2", label: "Address Line 2", required: true, placeholder: "Enter Address Line 2" },
  { 
    type: "dropdown", 
    name: "bloodGroup", 
    label: "Blood Group", 
    required: true, 
    options: [
      { label: "A+", value: "A+" },
      { label: "A-", value: "A-" },
      { label: "B+", value: "B+" },
      { label: "B-", value: "B-" },
      { label: "O+", value: "O+" },
      { label: "O-", value: "O-" },
      { label: "AB+", value: "AB+" },
      { label: "AB-", value: "AB-" }
    ]
  },
  { type: "date", name: "joinedDate", label: "Joined Date", required: true, placeholder: "Select Date" },
  { 
    type: "dropdown", 
    name: "branch", 
    label: "Branch", 
    required: true, 
    options: [
      { label: "Chennai", value: "chennai" },
      { label: "Bangalore", value: "bangalore" },
      { label: "Hyderabad", value: "hyderabad" }
    ]
  },
  { type: "file", name: "employeeImage", label: "Employee Image", required: true }
];

//Attendance View
export const events = [
  { title: "9 Hrs", start: "2025-09-07", color: "blue" },
  { title: "9 Hrs", start: "2025-09-08", color: "blue" },
  { title: "6 Hrs", start: "2025-09-11", color: "orange" },
  { title: "0 Hrs", start: "2025-09-14", color: "red" },
  { title: "7 Hrs", start: "2025-09-24", color: "orange" },
  { title: "9 Hrs", start: "2025-09-25", color: "blue" },
];

//View Employee
export const attendanceChip = [
  {
    title: "Total Days Present",
    value: 20,
    icon: <PersonIcon className='icon-size' />,
    color: "#116AEF",
  },
  {
    title: "Total Days Absent",
    value: 2,
    icon: <PersonIcon className='icon-size' />,
    color: "#925AD4",
  },
  {
    title: "Total Working Hours",
    value: 20,
    icon: <PersonIcon className='icon-size' />,
    color: "#6B62E3",
  }
];

export const attendanceColumns = [
  // {
  //   Header: "Employee ID",
  //   accessor: "employeeId",
  //   isLink: true,
  // },
  // {
  //   Header: "Employee Name",
  //   accessor: "employeeName",
  // },
  {
    Header: "Date",
    accessor: "date",
  },
  {
    Header: "In Time",
    accessor: "inTime",
  },
  {
    Header: "Out Time",
    accessor: "outTime",
  },
  {
    Header: "Total Hours",
    accessor: "totalHours",
  },
  {
    Header: "Attendance",
    accessor: "status",
  },
];

export const attendanceData = [
  {
    id: 1,
    employeeId: "",
    employeeName: "Sarah Brown",
    date: "Mar 01, 2025",
    inTime: "09:00 AM",
    outTime: "06:00 PM",
    totalHours: "9h",
    status: "Present",
  },
  {
    id: 2,
    employeeId: "EMP1022",
    employeeName: "John Smith",
    date: "Mar 02, 2025",
    inTime: "N/A",
    outTime: "N/A",
    totalHours: "N/A",
    status: "Absent",
  },
  {
    id: 3,
    employeeId: "EMP1023",
    employeeName: "Mary Johnson",
    date: "Mar 03, 2025",
    inTime: "09:00 AM",
    outTime: "06:00 PM",
    totalHours: "9h",
    status: "Present",
  },
  {
    id: 4,
    employeeId: "EMP1024",
    employeeName: "Michael Jones",
    date: "Mar 04, 2025",
    inTime: "09:00 AM",
    outTime: "06:00 PM",
    totalHours: "9h",
    status: "Present",
  },
  {
    id: 5,
    employeeId: "EMP1025",
    employeeName: "James Miller",
    date: "Mar 05, 2025",
    inTime: "09:00 AM",
    outTime: "06:00 PM",
    totalHours: "9h",
    status: "Present",
  },
  {
    id: 6,
    employeeId: "EMP1026",
    employeeName: "Emily Davis",
    date: "Mar 06, 2025",
    inTime: "N/A",
    outTime: "N/A",
    totalHours: "N/A",
    status: "Absent",
  },
  {
    id: 7,
    employeeId: "EMP1027",
    employeeName: "Robert Moore",
    date: "Mar 07, 2025",
    inTime: "09:00 AM",
    outTime: "06:00 PM",
    totalHours: "9h",
    status: "Present",
  },
  {
    id: 8,
    employeeId: "EMP1028",
    employeeName: "Olivia Wilson",
    date: "Mar 08, 2025",
    inTime: "09:00 AM",
    outTime: "06:00 PM",
    totalHours: "9h",
    status: "Present",
  },
];


export const reportsLineChartOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['Items Bought', 'Items Sold', 'Profit'] },
  grid: { left: '3%', right: '4%', bottom: '60px', containLabel: true },
  xAxis: {
    type: 'category',
    data: reportsSalesData.map(d => d.date),
  },
  yAxis: { type: 'value' },
  series: [
    {
      name: 'Items Bought',
      type: 'line',
      smooth: true,
      data: reportsSalesData.map(d => Number(d.itemsBought.replace('$', ''))),
    },
    {
      name: 'Items Sold',
      type: 'line',
      smooth: true,
      data: reportsSalesData.map(d => Number(d.itemsSold.replace('$', ''))),
    },
    {
      name: 'Profit',
      type: 'line',
      smooth: true,
      data: reportsSalesData.map(d => Number(d.profit.replace('$', ''))),
    },
  ],
};


export const reportsBarChartOption = {
  tooltip: { trigger: 'axis' },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: {
    type: 'category',
    data: reportsSalesData.map(d => d.date),
  },
  yAxis: { type: 'value' },
  series: [
    {
      name: 'Bills',
      type: 'bar',
      barWidth: '50%',
      itemStyle: { color: '#BA68C8' },
      data: reportsSalesData.map(d => d.bills),
    },
  ],
};

// Helper to calculate totals
const totalSold = reportsSalesData.reduce(
  (sum, d) => sum + Number(d.itemsSold.replace('$', '')),
  0
);
const totalProfit = reportsSalesData.reduce(
  (sum, d) => sum + Number(d.profit.replace('$', '')),
  0
);
const totalBought = reportsSalesData.reduce(
  (sum, d) => sum + Number(d.itemsBought.replace('$', '')),
  0
);

export const reportsDonutChartOption = {
  color: ['#66BB6A', '#116AEF', '#FFA726'],
  tooltip: { trigger: 'item' },
  legend: { orient: 'vertical', left: 'left' },
  series: [
    {
      name: 'Summary',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      label: { show: true, formatter: '{b}: {d}%' },
      labelLine: { show: true },
      data: [
        { value: totalBought, name: 'Total Bought' },
        { value: totalSold, name: 'Total Sold' },
        { value: totalProfit, name: 'Total Profit' },
      ],
    },
  ],
};

