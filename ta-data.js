var TA_EMAIL = "TA123456789@qq1.com";
var TA_COURSE_ID = "symbion_215a0ea5115c2b53b82215be";

function guardTa() {
  if (sessionStorage.getItem("neoschool-role") !== "ta") {
    location.replace("faculty.html");
    return false;
  }
  return true;
}

function taSignOut() {
  sessionStorage.removeItem("neoschool-session");
  sessionStorage.removeItem("neoschool-role");
  location.href = "faculty.html";
}

function readLeaves() {
  var raw = {};
  try { raw = JSON.parse(localStorage.getItem("neoschool-leave")) || {}; } catch (error) { raw = {}; }
  return Object.keys(raw).map(function (key) {
    var item = raw[key] || {};
    var parts = key.split("|");
    return {
      courseId: item.courseId || parts[0] || "",
      lecture: item.lecture || parts[1] || "Class",
      email: item.email || (parts.length > 2 ? parts[2] : ""),
      student: item.student || "Student",
      code: item.code || "",
      when: item.when || "",
      reason: item.reason || "",
      at: item.at || ""
    };
  }).filter(function (item) { return item.reason; }).sort(function (a, b) {
    return a.at < b.at ? 1 : a.at > b.at ? -1 : 0;
  });
}

function leaveStamp(iso) {
  var date = new Date(iso);
  if (isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Shanghai",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

function renderLeaveList(list, count) {
  var rows = readLeaves();
  list.innerHTML = "";
  if (count) count.textContent = rows.length ? rows.length + (rows.length === 1 ? " request" : " requests") : "";
  if (!rows.length) {
    var empty = document.createElement("p");
    empty.className = "leave-empty";
    empty.textContent = "No leave requests.";
    list.appendChild(empty);
    return;
  }
  rows.forEach(function (item) {
    var row = document.createElement("div");
    row.className = "session-row";
    var main = document.createElement("div");
    main.className = "session-main leave-main";
    var line = document.createElement("div");
    line.className = "leave-line";
    var name = document.createElement("span");
    name.className = "session-name";
    name.textContent = item.student;
    line.appendChild(name);
    if (item.email) {
      var email = document.createElement("span");
      email.className = "session-note";
      email.textContent = item.email;
      line.appendChild(email);
    }
    if (item.code) {
      var code = document.createElement("span");
      code.className = "code-badge";
      code.textContent = item.code;
      line.appendChild(code);
    }
    var klass = document.createElement("span");
    klass.className = "session-note";
    klass.textContent = [item.lecture, item.when].filter(Boolean).join(" · ");
    var reason = document.createElement("p");
    reason.className = "leave-reason";
    reason.textContent = item.reason;
    main.appendChild(line);
    main.appendChild(klass);
    main.appendChild(reason);
    row.appendChild(main);
    var meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = leaveStamp(item.at);
    row.appendChild(meta);
    list.appendChild(row);
  });
}

function bindAccount() {
  var button = document.getElementById("account");
  var menu = document.getElementById("account-menu");
  if (!button || !menu) return;
  button.addEventListener("click", function () {
    menu.hidden = !menu.hidden;
    button.setAttribute("aria-expanded", menu.hidden ? "false" : "true");
  });
  var signout = document.getElementById("signout");
  if (signout) signout.addEventListener("click", taSignOut);
}

var TA_TEAM = "chenjin@neoscholar.com (TA), CO005811 Teacher (Lead), Joan Qiu (Lead), Joan Qiu (TA), ningbeiqi (TA), Owned form TA check (TA), Reno LU (TA), TA123456789@qq1.com (TA), TA123456789@qq2.com (TA), TA123456789@qq3.com (TA), TA123456789@qq4.com (TA), tataceshi@qq11.com (TA), xiang (TA), chenjin@symbionspace.com (Co-instructor), John Zhang (Co-instructor)";

var TA_STAFF = [
  ["chenjin@neoscholar.com", "co_instructor", "inactive"],
  ["chenjin@neoscholar.com", "ta", "active"],
  ["chenjin@symbionspace.com", "co_instructor", "active"],
  ["CO005811 Student 3", "ta", "inactive"],
  ["CO005811 Teacher", "lead_instructor", "active"],
  ["Joan Qiu", "lead", "active"],
  ["Joan Qiu", "ta", "active"],
  ["John Zhang", "co_instructor", "active"],
  ["ningbeiqi", "ta", "active"],
  ["Owned form TA check", "ta", "active"],
  ["Reno LU", "ta", "active"],
  ["TA123456789@qq1.com", "ta", "active"],
  ["TA123456789@qq2.com", "ta", "active"],
  ["TA123456789@qq3.com", "ta", "active"],
  ["TA123456789@qq4.com", "ta", "active"],
  ["tataceshi@qq11.com", "ta", "active"],
  ["xiang", "ta", "active"]
];

var TA_STUDENTS = [
  ["123456789@qq5.com", "No email on file", "active", "10", "0", "0", "—", "No recent submission activity"],
  ["123456789@qq6.com", "No email on file", "active", "10", "0", "0", "—", "No recent submission activity"],
  ["CO005811 Student 1", "123456789@qq1.com", "active", "1", "11", "12", "68.5%", "Oct 28, 2:04 PM"],
  ["CO005811 Student 2", "123456789@qq2.com", "active", "9", "3", "3", "85.7%", "Oct 23, 7:03 AM"],
  ["CO005811 Student 3", "123456789@qq3.com", "active", "12", "0", "1", "100.0%", "Sep 30, 4:04 AM"],
  ["CO005811 Student 4", "123456789@qq4.com", "active", "12", "0", "1", "100.0%", "Sep 30, 4:25 AM"],
  ["Hao Zou", "No email on file", "active", "10", "0", "0", "—", "No recent submission activity"],
  ["Joan Qiu", "No email on file", "active", "7", "0", "0", "—", "No recent submission activity"],
  ["Joan Qiu", "No email on file", "active", "7", "0", "0", "—", "No recent submission activity"],
  ["Taylor Swift", "No email on file", "active", "11", "1", "1", "0.0%", "Oct 10, 7:19 AM"]
];

var TA_VOICE = [
  ["CO005811 Student 4", "状态未知"],
  ["CO005811 Student 2", "状态未知"],
  ["CO005811 Student 3", "状态未知"],
  ["YKID_2064885041459798017", "状态未知"]
];

var TA_SESSIONS = [
  ["Session 1", "CURRENT", "plan ✓", "monitoring"],
  ["Session 2", "", "plan ✓", "prepared"],
  ["Session 3", "", "plan ✓", "prepared"],
  ["Session 4", "", "plan ✓", "prepared"],
  ["Session 5", "", "plan ✓", "prepared"],
  ["Session 6", "", "", "planned"],
  ["Session 7", "", "plan ✓", "prepared"],
  ["Session 8", "", "", "planned"],
  ["Session 9", "", "", "planned"],
  ["Session 10", "", "", "planned"],
  ["Session 11", "", "", "planned"],
  ["Session 12", "", "", "planned"],
  ["Session 13", "", "", "planned"],
  ["Session 14", "", "", "planned"],
  ["Session 15", "", "", "planned"]
];

var TA_ROOMS = [
  ["Test Class Live", "2026-10-02 15:09", "Ends 2026-10-02 17:09 · 2h", "Ended", "View recording"],
  ["Test3", "2026-09-30 23:31 (UTC+8)", "Ends 2026-10-01 01:31 (UTC+8) · 2h", "Ended", "Recording not available yet"],
  ["20261013测试课堂1", "2026-10-13 10:00 (UTC+8)", "Ends 2026-10-13 12:00 (UTC+8) · 2h", "Ended", "Recording not available yet"],
  ["20261014测试课堂01", "2026-10-14 09:30 (UTC+8)", "Ends 2026-10-14 11:30 (UTC+8) · 2h", "Ended", "Recording not available yet"],
  ["test222", "2026-10-14 12:17 (UTC+8)", "Ends 2026-10-14 14:17 (UTC+8) · 2h", "Ended", "Recording not available yet"],
  ["20261022-1", "2026-10-22 13:45 (UTC+8)", "Ends 2026-10-22 15:45 (UTC+8) · 2h", "Ended", "View recording"],
  ["20261023-1", "2026-10-23 15:48 (UTC+8)", "Ends 2026-10-23 17:48 (UTC+8) · 2h", "Ended", "Recording not available yet"],
  ["20261023-2", "2026-10-23 16:00 (UTC+8)", "Ends 2026-10-23 18:00 (UTC+8) · 2h", "Ended", "Recording not available yet"],
  ["20261028-Test1", "2026-10-28 14:30 (UTC+8)", "Ends 2026-10-28 16:30 (UTC+8) · 2h", "Ended", "View recording"],
  ["20261028-Test2", "2026-10-28 15:35 (UTC+8)", "Ends 2026-10-28 17:35 (UTC+8) · 2h", "Ended", "Recording not available yet"],
  ["20261028-Test3", "2026-10-28 14:48 (UTC+8)", "Ends 2026-10-28 16:48 (UTC+8) · 2h", "Ended", "View recording"],
  ["20261028-Test4", "2026-10-28 14:45 (UTC+8)", "Ends 2026-10-28 16:45 (UTC+8) · 2h", "Ended", "Recording not available yet"]
];

var TA_CONTENT = [
  ["Assignment", "1104", "DRAFT"],
  ["Assignment", "20261028-Test1", "PUBLISHED"],
  ["Assignment", "20261028-Test1", "PUBLISHED"],
  ["Assignment", "64天天儿天天", "PUBLISHED"],
  ["Assignment", "9", "PUBLISHED"],
  ["Assignment", "A1: Setup and Hello, Data (pilot submission)", "PUBLISHED"],
  ["Reading", "Blockchain Economics chap6", "DRAFT"],
  ["Reading", "chap10 产业数字化转型", "DRAFT"],
  ["Slides", "chap14 数字经济与税收及货币政策", "DRAFT"],
  ["Reading", "chap6 大数据与企业策略", "DRAFT"],
  ["Other", "CS101_Test_Course_Syllabus.pdf", "PUBLISHED"],
  ["Other", "CS101_Week01_Lecture.pptx", "PUBLISHED"],
  ["Assignment", "homework", "PUBLISHED"],
  ["Assignment", "hw", "DRAFT"],
  ["Assignment", "hw2", "PUBLISHED"],
  ["Code", "ipython", "PUBLISHED"],
  ["Other", "Original NeoScholar test syllabus PDF (reference)", "PUBLISHED"],
  ["Reading", "perplexity", "DRAFT"],
  ["Assignment", "QA-0930-截止前提交与撤回测试", "DRAFT"],
  ["Assignment", "QA-0930-截止时间保存验证", "DRAFT"],
  ["Assignment", "QA-1001-作业基础链路", "PUBLISHED"],
  ["Other", "QA-1001-作业基础链路 · .npmrc", "PUBLISHED"],
  ["Assignment", "QA-1003-原有文字附件作业回归", "PUBLISHED"],
  ["Assignment", "QA-1003-定时发布与截止验收", "PUBLISHED"],
  ["Assignment", "QA-1003-提交限制复验", "PUBLISHED"],
  ["Assignment", "QA-1003-混合作业验收", "PUBLISHED"],
  ["Other", "QA-1003-混合作业验收 · 作业资料.txt", "PUBLISHED"],
  ["Assignment", "QA-1004-修复综合复验", "PUBLISHED"],
  ["Assignment", "QA-1004-首次提交边界复验", "PUBLISHED"],
  ["Assignment", "QA-1008-Content入口复测", "PUBLISHED"],
  ["Assignment", "QA-1008-Content混合与定时复测", "PUBLISHED"],
  ["Other", "QA-1008-Content混合与定时复测 · 作业资料.txt", "PUBLISHED"],
  ["Assignment", "QA-1012-截止与未用次数边界", "PUBLISHED"],
  ["Assignment", "QA-1012-提交规则验收", "PUBLISHED"],
  ["Assignment", "QA-1012-混合配图与评分验收", "PUBLISHED"],
  ["Assignment", "QA-1012-第二窗口未交与延期验收", "PUBLISHED"],
  ["Assignment", "QA-1012-补测定时与附件", "PUBLISHED"],
  ["Assignment", "QA-1012-问答附件与逐人公布", "PUBLISHED"],
  ["Assignment", "QA-1013-人数与名单修复复测", "PUBLISHED"],
  ["Assignment", "QA-1014-返回列表刷新复测", "PUBLISHED"],
  ["Assignment", "QA-1016-待批改与零分草稿复测", "PUBLISHED"],
  ["Other", "S1 instructor-only UI upload smoke test — DO NOT PUBLISH", "DRAFT"],
  ["Other", "Symbion 群聊会议 主持人工具与角色权限设计文档", "DRAFT"],
  ["Assignment", "test1028", "DRAFT"],
  ["Assignment", "test1104", "DRAFT"],
  ["Assignment", "Test333", "DRAFT"],
  ["Assignment", "This work", "PUBLISHED"],
  ["Assignment", "Week 1 knowledge check (pilot)", "PUBLISHED"],
  ["Slides", "Week 1: Computing, Setup & Problem Solving", "PUBLISHED"],
  ["Slides", "Week 1: Computing, Setup & Problem Solving (read online)", "PUBLISHED"],
  ["Slides", "Week 1: Computing, Setup & Problem Solving (read online) (Copy)", "DRAFT"],
  ["Slides", "Week 1: Computing, Setup & Problem Solving (read online) (Copy)", "DRAFT"],
  ["Assignment", "为二位", "PUBLISHED"],
  ["Other", "修改list 张柏俣 更新", "PUBLISHED"],
  ["Assignment", "儿童任天堂", "DRAFT"],
  ["Reading", "卢悦 个人简历", "PUBLISHED"],
  ["Other", "去二人玩儿", "DRAFT"],
  ["Assignment", "幼儿园有有有有有有有有有", "PUBLISHED"],
  ["Other", "微认证2.pdf", "PUBLISHED"],
  ["Exam / Quiz", "模拟题数字经济", "DRAFT"],
  ["Assignment", "测试10-1", "PUBLISHED"],
  ["Other", "测试10-1 · neoschool-quick-test-guide.zh-CN.docx", "PUBLISHED"],
  ["Assignment", "测试10-1晚上", "PUBLISHED"],
  ["Other", "测试10-1晚上 · neoschool-quick-test-guide.zh-CN.docx", "PUBLISHED"],
  ["Assignment", "测试1029", "DRAFT"],
  ["Assignment", "附件测试10-1", "PUBLISHED"],
  ["Slides", "附件测试10-1 · 1.pptx", "PUBLISHED"]
];

var TA_LATER = [
  ["Session 2", "11 items"],
  ["Session 3", "9 items"],
  ["Session 4", "6 items"],
  ["Session 5", "6 items"],
  ["Session 6 · Midterm Exam", "3 items"],
  ["Session 7", "4 items"],
  ["Session 8", "3 items"],
  ["Session 9", "0 items"],
  ["Session 10", "0 items"],
  ["Session 11 · Final Report", "0 items"]
];

var TA_ASSIGNMENTS = [
  ["draft", "S1", "100 pts", "Due Sep 30, 12:14 PM", "Test333", "0 submitted", "0%"],
  ["draft", "S1", "100 pts", "Due Sep 30, 4:08 PM", "儿童任天堂", "0 submitted", "0%"],
  ["released", "S1", "100 pts", "", "QA-1001-作业基础链路", "1 submitted", "100%"],
  ["released", "S1", "100 pts", "Due Oct 1, 10:27 PM", "测试10-1晚上", "2 submitted", "100%"],
  ["draft", "S1", "100 pts", "Due Oct 2, 1:44 AM", "hw", "0 submitted", "0%"],
  ["draft", "S1", "100 pts", "Due Oct 2, 6:00 PM", "QA-0930-截止时间保存验证", "0 submitted", "0%"],
  ["released", "S1", "100 pts", "", "QA-1003-混合作业验收", "1 submitted", "100%"],
  ["released", "S1", "10 pts", "", "QA-1003-定时发布与截止验收", "1 submitted · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "", "QA-1003-原有文字附件作业回归", "1 submitted", "100%"],
  ["released", "S1", "100 pts", "Due Oct 3, 3:38 PM", "QA-1003-提交限制复验", "1 submitted · drafted 1", "0%"],
  ["released", "S1", "100 pts", "", "QA-1004-修复综合复验", "1 submitted", "100%"],
  ["released", "S1", "100 pts", "", "QA-1004-首次提交边界复验", "0 submitted", "0%"],
  ["released", "S1", "100 pts", "Due Oct 9, 10:00 AM", "QA-1008-Content入口复测", "1 submitted · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 9, 10:00 AM", "QA-1008-Content混合与定时复测", "1 submitted · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 10, 11:08 AM", "9", "1 submitted", "100%"],
  ["released", "S1", "100 pts", "Due Oct 10, 11:32 PM", "64天天儿天天", "1 submitted · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 12, 2:00 AM", "QA-1012-第二窗口未交与延期验收", "1/5 · late 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 12, 3:00 AM", "QA-1012-提交规则验收", "1/5 · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 12, 3:18 AM", "QA-1012-截止与未用次数边界", "1/5 · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 12, 4:00 AM", "QA-1012-混合配图与评分验收", "1/5", "100%"],
  ["released", "S1", "100 pts", "Due Oct 12, 6:52 AM", "QA-1012-补测定时与附件", "2/5 · late 2", "0%"],
  ["released", "S1", "100 pts", "Due Oct 12, 7:26 AM", "为二位", "0/5", "0%"],
  ["released", "S1", "100 pts", "", "QA-1013-人数与名单修复复测", "2/5 · awaiting 2", "0%"],
  ["released", "S1", "100 pts", "Due Oct 13, 2:23 AM", "This work", "1/5 · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 13, 10:00 AM", "QA-1012-问答附件与逐人公布", "2/5 · awaiting 1", "50%"],
  ["released", "S1", "100 pts", "", "QA-1014-返回列表刷新复测", "2/5 · awaiting 2", "0%"],
  ["released", "S1", "100 pts", "Due Oct 16, 1:39 AM", "homework", "0/8", "0%"],
  ["released", "S1", "100 pts", "", "QA-1016-待批改与零分草稿复测", "1/5 · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 16, 11:40 PM", "幼儿园有有有有有有有有有", "1 submitted · awaiting 1", "0%"],
  ["released", "S1", "100 pts", "Due Oct 24, 10:14 AM", "测试10-1", "2 submitted · awaiting 2", "0%"],
  ["released", "S1", "100 pts", "Due Oct 25, 1:46 AM", "hw2", "1/8 · awaiting 1", "0%"],
  ["released", "S2", "100 pts", "Due Oct 26, 3:42 AM", "hw-test", "2/8 · awaiting 2", "0%"],
  ["released", "S2", "100 pts", "Due Oct 26, 6:11 AM", "教授端测试", "0/8", "0%"],
  ["released", "S2", "100 pts", "Due Oct 27, 2:44 AM", "1", "0/8", "0%"],
  ["draft", "S2", "100 pts", "Due Oct 28, 2:37 AM", "1026test", "0 submitted", "0%"],
  ["draft", "S1", "100 pts", "", "测试1029", "0 submitted", "0%"],
  ["released", "S1", "100 pts", "Due Oct 29, 8:38 AM", "20261028-Test1", "1/8", "100%"],
  ["released", "S1", "100 pts", "Due Oct 29, 8:50 AM", "20261028-Test1", "1/8", "100%"],
  ["draft", "S1", "100 pts", "Due Oct 30, 7:01 AM", "test1028", "0 submitted", "0%"],
  ["draft", "S2", "100 pts", "Due Oct 31, 3:51 AM", "无二分威风威风", "0 submitted", "0%"],
  ["released", "S1", "100 pts", "Due Oct 31, 11:16 AM", "附件测试10-1", "1 submitted · awaiting 1", "0%"],
  ["draft", "S1", "100 pts", "", "1104", "0 submitted", "0%"],
  ["draft", "S1", "100 pts", "", "test1104", "0 submitted", "0%"],
  ["released", "S1", "100 pts", "Due Nov 10, 3:00 PM", "A1: Setup and Hello, Data (pilot submission)", "2 submitted", "100%"],
  ["draft", "S1", "100 pts", "Due Nov 10, 3:00 PM", "QA-0930-截止前提交与撤回测试", "0 submitted", "0%"],
  ["released", "S3", "100 pts", "Due Oct 29, 7:37 AM", "1028HW", "1/8", "100%"],
  ["released", "S3", "100 pts", "Due Oct 30, 7:19 AM", "1028TAtest!!!", "1/8 · awaiting 1", "0%"],
  ["draft", "S4", "100 pts", "", "Test1", "0 submitted", "0%"],
  ["draft", "S4", "100 pts", "Due Sep 30, 12:12 PM", "Test2", "0 submitted", "0%"],
  ["draft", "S4", "100 pts", "Due Nov 21, 7:06 AM", "test", "0 submitted", "0%"],
  ["draft", "S5", "100 pts", "", "1104", "0 submitted", "0%"],
  ["draft", "S5", "100 pts", "Due Nov 4, 3:16 AM", "Test", "0 submitted", "0%"],
  ["draft", "S5", "100 pts", "Due Nov 5, 3:21 AM", "test2", "0 submitted", "0%"],
  ["draft", "S7", "100 pts", "Due Nov 3, 4:00 PM", "11041104", "0 submitted", "0%"]
];

var TA_ANNOUNCEMENTS = [
  ["PUBLISHED", "DDDDDD", "DDDD", "Study groups: 111, 222, group 1, student1\\2 · 7 current recipients", "Published Nov 20, 3:03 PM", ""],
  ["PUBLISHED", "TESTTTTTTTTT", "ADSD", "Study groups: 111 · 2 current recipients", "Published Nov 20, 3:03 PM", ""],
  ["PUBLISHED", "333", "41267", "All 10 active students", "Published Oct 28, 2:10 PM · Updated Nov 20, 3:02 PM", ""],
  ["PUBLISHED", "222", "32132131", "All 10 active students", "Published Oct 28, 2:10 PM", ""],
  ["PUBLISHED", "111", "321321", "All 10 active students", "Published Oct 28, 2:10 PM", ""],
  ["PUBLISHED", "测试", "睡觉时总在凌晨3、4点醒来，提醒：或暗示4大疾病，别忽视。一、血糖波动引发的夜间低糖反应。二、呼吸系统受阻导致的缺氧唤醒。三、心脏功能减弱发出的预警信号。四、情绪障碍与神经递质失衡。温馨提示：内容中医疗科普知识仅供参考，不构成用药指南，不作诊断依据，无行医资格切勿自行操作，若有不适请及时到医院就诊。", "All 10 active students", "Published Oct 28, 1:37 PM", ""],
  ["PUBLISHED", "test", "333", "Selected students: CO005811 Student 4", "Published Oct 28, 12:05 PM · Session 1", "ceshi.docx · 15.1 KB"],
  ["PUBLISHED", "11111", "11111111未", "All 10 active students", "Published Oct 14, 12:28 PM", ""],
  ["PUBLISHED", "A Test", "How are you", "All 10 active students", "Published Oct 13, 10:11 AM", ""],
  ["DRAFT", "1", "1", "All 10 active students", "Draft · students cannot see this yet", ""],
  ["PUBLISHED", "12333", "11", "All 10 active students", "Published Oct 2, 9:19 PM", ""],
  ["PUBLISHED", "TTTTest", "111", "All 10 active students", "Published Oct 2, 9:16 PM", ""],
  ["PUBLISHED", "12355gb", "trdt", "All 10 active students", "Published Oct 2, 8:19 PM", ""],
  ["PUBLISHED", "try", "try", "All 10 active students", "Published Oct 2, 12:25 PM", ""],
  ["PUBLISHED", "Ths Test", "q", "All 10 active students", "Published Oct 2, 7:15 AM", ""],
  ["PUBLISHED", "1", "111", "All 10 active students", "Published Oct 1, 11:34 PM · Updated Oct 1, 11:35 PM", "ascii.c · sy2.java · ipython.py · cosmo.zip"],
  ["PUBLISHED", "abc", "abc", "All 10 active students", "Published Oct 1, 11:07 PM", ""],
  ["PUBLISHED", "Yes", "For sure", "All 10 active students", "Published Oct 1, 11:05 PM", ""],
  ["PUBLISHED", "Miss Americana", "dhuf", "All 10 active students", "Published Oct 1, 11:04 PM", ""],
  ["PUBLISHED", "1111111", "1111", "Selected students: CO005811 Student 1", "Published Oct 1, 8:08 PM", ""],
  ["PUBLISHED", "Test1234", "111", "Selected students: CO005811 Student 1", "Published Oct 1, 8:05 PM · Updated Oct 1, 8:19 PM", ""],
  ["PUBLISHED", "Test888", "111", "Selected students: CO005811 Student 2", "Published Oct 1, 8:04 PM", ""],
  ["PUBLISHED", "Test4", "看", "All 10 active students", "Published Oct 1, 1:23 PM", "Instructor-考试设计-2026-09-30.docx · 229.9 KB"],
  ["PUBLISHED", "Test3", "aaa", "All 10 active students", "Published Oct 1, 1:20 PM", "student-03.png · 220.2 KB"],
  ["PUBLISHED", "Test2", "Another Test", "All 10 active students", "Published Oct 1, 1:01 PM", ""],
  ["PUBLISHED", "Test1", "This is a test.", "All 10 active students", "Published Oct 1, 12:59 PM", ""],
  ["PUBLISHED", "QA-1001-公告基础链路", "QA-1001-ANN-V2：公告更新成功核对标记。请学生确认能看到V2正文并下载附件。无教学要求、无学分。", "All 10 active students", "Published Oct 1, 9:50 AM · Updated Oct 1, 9:52 AM", "QA-1001-basic-material.txt · 0.1 KB"],
  ["PUBLISHED", "QA-0930-立即发布公告", "QA-0930-ANN-02：功能测试，无教学要求、无学分。验证直接立即发布、学生端显示及邮件提醒。", "All 10 active students", "Published Sep 30, 3:38 PM", ""],
  ["PUBLISHED", "QA-0930-公告草稿转发布", "功能测试公告，无教学要求、无学分。用于验证教师保存草稿、发布、学生可见性及邮件提醒。测试标识 QA-0930-ANN-01。", "All 10 active students", "Published Sep 30, 2:59 PM", ""],
  ["PUBLISHED", "Test", "If you know you know", "All 10 active students", "Published Sep 30, 12:29 PM", ""],
  ["PUBLISHED", "Welcome to the CO005811 course pilot", "The course syllabus and Week 1–8 lecture slides are available in Syllabus and Content. The A1 pilot submission and Week 1 knowledge check are in Assignments. This is a test course. Follow the current assignment cards for tasks and due dates.", "All 10 active students", "Published Sep 30, 10:37 AM · Session 1", ""],
  ["PUBLISHED", "Welcome", "Hi, welcome to this course！\n\nI am your professor Dr. Rocket.", "All 10 active students", "Published Jun 11, 6:49 PM", ""]
];

var TA_THREADS = [
  ["Question about Week 1: Computing, Setup & Problem Solving (read online)", "哦哦", "CO005811 Student 4", 0, "Nov 3", false],
  ["Question about 111111", "你好", "CO005811 Student 4", 0, "Nov 3", false],
  ["Question about Week 1: Computing, Setup & Problem Solving (read online)", "测试提出的问题", "CO005811 Student 3", 1, "Nov 2", false],
  ["Question about Week 1: Computing, Setup & Problem Solving (read online)", "1030复测", "CO005811 Student 4", 2, "Nov 2", false],
  ["Question about Week 1: Computing, Setup & Problem Solving (read online)", "测试222", "CO005811 Student 3", 0, "Oct 30", false],
  ["Question about Week 1: Computing, Setup & Problem Solving (read online)", "测试1030 1031", "CO005811 Student 3", 0, "Oct 30", false],
  ["Question about Week 1: Computing, Setup & Problem Solving (read online)", "你好你好", "CO005811 Student 3", 0, "Oct 30", false],
  ["Question about Week 1: Computing, Setup & Problem Solving", "1111", "CO005811 Student 4", 0, "Oct 29", false],
  ["Question about Week 1: Computing, Setup & Problem Solving", "1111", "CO005811 Student 1", 0, "Oct 29", false],
  ["Question about Week 1: Computing, Setup & Problem Solving", "T16-Test-C1啊啊啊", "CO005811 Student 1", 0, "Oct 28", true],
  ["Question about Week 1: Computing, Setup & Problem Solving", "Test-S20-261028", "CO005811 Student 4", 2, "Oct 28", false],
  ["T015-test-1028", "中午吃什么", "TA123456789@qq4.com", 2, "Oct 28", false],
  ["Test-S24-261028", "1111", "CO005811 Student 4", 0, "Oct 28", false],
  ["11", "Original post deleted.", "CO005811 Student 4", 0, "Oct 28", false],
  ["Question about Week 1: Computing, Setup & Problem Solving", "Original post deleted.", "CO005811 Student 4", 0, "Oct 28", false],
  ["Question about 测试10-1 · neoschool-quick-test-guide.zh-CN.docx", "v速攻洞悉五千年打的那么快", "xiang", 1, "Oct 15", false],
  ["求机器学习焚决", "完全学不懂机器学习，大佬都是怎么学习的啊", "CO005811 Teacher", 5, "Oct 12", true],
  ["呼呼睡会都忘记打破", "徐劲松的机票的u服务98i", "xiang", 1, "Oct 12", false],
  ["hhhhhhhhhhh是滴副产物给35个2 也太贵 好2已3日5铽给额瓜娃刚刚", "11111111111", "chenjin@neoscholar.com", 0, "Oct 11", false],
  ["印度史考试", "哈哈哈哈哈哈哈哈哈哈哈哈", "CO005811 Teacher", 1, "Oct 1", false]
];

var TA_QUEUE = [
  ["awaiting", "hw2", "CO005811 Student 2", "VIEWED", "A1", "Oct 23 · rev 3", ""],
  ["awaiting", "hw-test", "CO005811 Student 2", "VIEWED", "A1", "Oct 23 · rev 1", ""],
  ["awaiting", "hw-test", "CO005811 Student 1", "VIEWED", "A1", "Oct 23 · rev 1", ""],
  ["awaiting", "QA-1014-返回列表刷新复测", "CO005811 Student 2", "VIEWED", "A1", "Oct 14 · rev 1", ""],
  ["awaiting", "QA-1014-返回列表刷新复测", "CO005811 Student 1", "VIEWED", "A1", "Oct 14 · rev 2", ""],
  ["awaiting", "QA-1012-问答附件与逐人公布", "CO005811 Student 2", "VIEWED", "A1", "Oct 12 · rev 1", ""],
  ["awaiting", "QA-1012-补测定时与附件", "CO005811 Student 2", "VIEWED", "A1", "Oct 12 · rev 1", ""],
  ["awaiting", "QA-1012-补测定时与附件", "CO005811 Student 1", "VIEWED", "A1", "Oct 13 · rev 4", ""],
  ["awaiting", "QA-1013-人数与名单修复复测", "CO005811 Student 2", "VIEWED", "A1", "Oct 13 · rev 1", ""],
  ["awaiting", "QA-1013-人数与名单修复复测", "CO005811 Student 1", "VIEWED", "A1", "Oct 13 · rev 2", ""],
  ["awaiting", "测试10-1", "CO005811 Student 2", "VIEWED", "A1", "Oct 23 · rev 1", ""],
  ["awaiting", "测试10-1", "CO005811 Student 1", "VIEWED", "A1", "Oct 2 · rev 2", ""],
  ["awaiting", "幼儿园有有有有有有有有有", "CO005811 Student 1", "UNREAD", "A1", "Oct 2 · rev 4", "Updated"],
  ["awaiting", "QA-1012-截止与未用次数边界", "CO005811 Student 1", "VIEWED", "A1", "Oct 12 · rev 1", ""],
  ["awaiting", "QA-1008-Content混合与定时复测", "CO005811 Student 1", "UNREAD", "A1", "Oct 8 · rev 1", "New submission"],
  ["awaiting", "QA-1003-定时发布与截止验收", "CO005811 Student 1", "LATE", "A1", "Oct 3 · rev 2", "Updated"],
  ["awaiting", "QA-1012-第二窗口未交与延期验收", "CO005811 Student 1", "UNREAD", "A1", "Oct 12 · rev 3", "Updated"],
  ["awaiting", "附件测试10-1", "CO005811 Student 1", "UNREAD", "A1", "Oct 2 · rev 4", "Updated"],
  ["awaiting", "QA-1012-提交规则验收", "CO005811 Student 1", "UNREAD", "A1", "Oct 12 · rev 4", "Updated"],
  ["awaiting", "QA-1016-待批改与零分草稿复测", "CO005811 Student 1", "VIEWED", "A1", "Oct 16 · rev 2", ""],
  ["awaiting", "1028TAtest!!!", "CO005811 Student 1", "VIEWED", "A1", "Oct 28 · rev 3", ""],
  ["awaiting", "This work", "CO005811 Student 1", "UNREAD", "A1", "Oct 12 · rev 3", "Updated"],
  ["awaiting", "QA-1008-Content入口复测", "CO005811 Student 1", "UNREAD", "A1", "Oct 8 · rev 1", "New submission"],
  ["awaiting", "64天天儿天天", "CO005811 Student 1", "UNREAD", "A1", "Oct 2 · rev 3", "Updated"],
  ["drafted", "QA-1003-提交限制复验", "CO005811 Student 1", "NEO DRAFT", "A1", "Oct 3 · rev 1", "New submission"],
  ["posted", "9", "Taylor Swift", "POSTED", "Teaching group not verified", "Oct 10 · rev 2", "0%"],
  ["posted", "A1: Setup and Hello, Data (pilot submission)", "CO005811 Student 2", "POSTED", "A1", "Sep 30 · rev 1", "80%"],
  ["posted", "A1: Setup and Hello, Data (pilot submission)", "CO005811 Student 1", "POSTED", "A1", "Sep 30 · rev 1", "100%"],
  ["posted", "测试10-1晚上", "CO005811 Student 2", "POSTED", "A1", "Oct 1 · rev 1", "77%"],
  ["posted", "测试10-1晚上", "CO005811 Student 1", "POSTED", "A1", "Oct 1 · rev 2", "7%"],
  ["posted", "QA-1001-作业基础链路", "CO005811 Student 1", "POSTED", "A1", "Oct 1 · rev 1", "85%"],
  ["posted", "20261028-Test1", "CO005811 Student 1", "POSTED", "A1", "Oct 28 · rev 3", "0%"],
  ["posted", "QA-1012-混合配图与评分验收", "CO005811 Student 1", "POSTED", "A1", "Oct 12 · rev 2", "95%"],
  ["posted", "QA-1003-原有文字附件作业回归", "CO005811 Student 1", "POSTED", "A1", "Oct 3 · rev 1", "70%"],
  ["posted", "20261028-Test1", "CO005811 Student 1", "POSTED", "A1", "Oct 28 · rev 1", "100%"],
  ["posted", "1028HW", "CO005811 Student 1", "POSTED", "A1", "Oct 28 · rev 1", "100%"],
  ["posted", "QA-1012-问答附件与逐人公布", "CO005811 Student 1", "POSTED", "A1", "Oct 12 · rev 2", "90%"],
  ["posted", "QA-1003-混合作业验收", "CO005811 Student 1", "POSTED", "A1", "Oct 3 · rev 3", "90%"],
  ["posted", "QA-1004-修复综合复验", "CO005811 Student 1", "POSTED", "A1", "Oct 4 · rev 2", "85%"]
];

var TA_GRADEBOOK = [
  ["Hao Zou", "Teaching group not verified", "At risk", "No data", "0 posted", "19", "0"],
  ["Joan Qiu", "Teaching group not verified", "At risk", "No data", "0 posted", "10", "0"],
  ["Joan Qiu", "Teaching group not verified", "At risk", "No data", "0 posted", "10", "0"],
  ["CO005811 Student 4", "A1", "At risk", "No data", "0 posted", "27", "0"],
  ["Taylor Swift", "Teaching group not verified", "At risk", "0", "1 posted", "26", "0"],
  ["123456789@qq5.com", "Teaching group not verified", "At risk", "No data", "0 posted", "19", "0"],
  ["CO005811 Student 2", "A1", "Data needs verification", "Needs verification", "0 posted", "20", "5"],
  ["CO005811 Student 3", "A1", "At risk", "No data", "0 posted", "27", "0"],
  ["CO005811 Student 1", "A1", "Data needs verification", "Needs verification", "6 posted", "7", "15"],
  ["123456789@qq6.com", "Teaching group not verified", "At risk", "No data", "0 posted", "19", "0"]
];

var TA_OPENED = {
  "QA-1012-截止与未用次数边界|CO005811 Student 1": {
    when: "Submitted Oct 12, 11:15 AM",
    text: "边界版本1：截止前正式提交，剩余两次。",
    points: 100
  }
};
