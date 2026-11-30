import{e as u,t as b,c as L,i as j,h as q}from"./index-C165SkNM.js";import{l as S}from"./lc-slugs-CPY8yoYV.js";const v=[{key:"sort",name:"排序与选择"},{key:"binary",name:"二分"},{key:"pointer",name:"双指针与窗口"},{key:"link",name:"链表"},{key:"tree",name:"树"},{key:"graph",name:"图与并查集"},{key:"stack",name:"栈与单调栈"},{key:"string",name:"字符串"},{key:"design",name:"设计题"}],d=[{id:"quick-sort",name:"快速排序（随机 pivot + 三路分区）",cat:"sort",freq:"high",time:"平均 O(n log n)，最坏 O(n²)",space:"O(log n) 递归栈",when:"让你手写一个原地、不稳定的 O(n log n) 排序时直接掏这版，重复元素多也不会退化。",pitfall:["分区边界写成 lo <= hi 递归会栈溢出，必须 lo >= hi 立刻返回","有序数组一定要随机选 pivot，固定取首元素直接退化 O(n²)","三路分区里 a[i] > pivot 换进来的是未判定元素，此时 i 不能自增"],chapter:"ch05",leetcode:[912,215],java:`class Solution {
  public int[] sortArray(int[] nums) {
    sort(nums, 0, nums.length - 1);
    return nums;
  }

  private void sort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[lo + (int) (Math.random() * (hi - lo + 1))];
    int lt = lo, i = lo, gt = hi;   // [lo, lt) < pivot，(gt, hi] > pivot
    while (i <= gt) {
      if (a[i] < pivot) swap(a, lt++, i++);
      else if (a[i] > pivot) swap(a, i, gt--);
      else i++;
    }
    sort(a, lo, lt - 1);
    sort(a, gt + 1, hi);
  }

  private void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
  }
}`,python:`import random

class Solution:
  def sortArray(self, nums):
    self.sort(nums, 0, len(nums) - 1)
    return nums

  def sort(self, a, lo, hi):
    if lo >= hi:
      return
    pivot = a[random.randint(lo, hi)]
    lt, i, gt = lo, lo, hi   # [lo, lt) < pivot，(gt, hi] > pivot
    while i <= gt:
      if a[i] < pivot:
        a[lt], a[i] = a[i], a[lt]
        lt += 1
        i += 1
      elif a[i] > pivot:
        a[i], a[gt] = a[gt], a[i]
        gt -= 1
      else:
        i += 1
    self.sort(a, lo, lt - 1)
    self.sort(a, gt + 1, hi)`,cpp:`#include <vector>
#include <cstdlib>
#include <algorithm>
using namespace std;

class Solution {
public:
  vector<int> sortArray(vector<int>& nums) {
    sort(nums, 0, (int) nums.size() - 1);
    return nums;
  }

private:
  void sort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[lo + rand() % (hi - lo + 1)];
    int lt = lo, i = lo, gt = hi;   // [lo, lt) < pivot，(gt, hi] > pivot
    while (i <= gt) {
      if (a[i] < pivot) swap(a[lt++], a[i++]);
      else if (a[i] > pivot) swap(a[i], a[gt--]);
      else i++;
    }
    sort(a, lo, lt - 1);
    sort(a, gt + 1, hi);
  }
};`},{id:"merge-sort",name:"归并排序（含逆序对计数变体）",cat:"sort",freq:"high",time:"O(n log n)",space:"O(n) 辅助数组",when:"要求稳定排序、或题目问「数组中的逆序对」「翻转对」「排序链表」时用分治合并这一套。",pitfall:["合并时比较必须写 a[i] <= a[j]，写成 < 会丢掉稳定性","tmp 数组只写回 [lo, hi] 区间，整段写回会把别处的值覆盖掉","逆序对计数要放在 a[i] > a[j] 那一刻，累加 mid - i + 1，且要用 long 防溢出"],chapter:"ch05",leetcode:[912,315,493],java:`class Solution {
  public int[] sortArray(int[] nums) {
    mergeSort(nums, new int[nums.length], 0, nums.length - 1);
    return nums;
  }

  private void mergeSort(int[] a, int[] tmp, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, tmp, lo, mid);
    mergeSort(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
      // 逆序对变体：此处 a[i] > a[j] 时，本层新增 mid - i + 1 个逆序对
      tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (int t = lo; t <= hi; t++) a[t] = tmp[t];
  }
}`,python:`class Solution:
  def sortArray(self, nums):
    self.tmp = [0] * len(nums)
    self.mergeSort(nums, 0, len(nums) - 1)
    return nums

  def mergeSort(self, a, lo, hi):
    if lo >= hi:
      return
    mid = lo + (hi - lo) // 2
    self.mergeSort(a, lo, mid)
    self.mergeSort(a, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
      # 逆序对变体：a[i] > a[j] 时，本层新增 mid - i + 1 个逆序对
      if a[i] <= a[j]:
        self.tmp[k] = a[i]
        i += 1
      else:
        self.tmp[k] = a[j]
        j += 1
      k += 1
    while i <= mid:
      self.tmp[k] = a[i]
      i += 1
      k += 1
    while j <= hi:
      self.tmp[k] = a[j]
      j += 1
      k += 1
    for t in range(lo, hi + 1):
      a[t] = self.tmp[t]`,cpp:`#include <vector>
using namespace std;

class Solution {
public:
  vector<int> sortArray(vector<int>& nums) {
    vector<int> tmp(nums.size());
    mergeSort(nums, tmp, 0, (int) nums.size() - 1);
    return nums;
  }

private:
  void mergeSort(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, tmp, lo, mid);
    mergeSort(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
      // 逆序对变体：a[i] > a[j] 时，本层新增 mid - i + 1 个逆序对
      tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (int t = lo; t <= hi; t++) a[t] = tmp[t];
  }
};`},{id:"heap-sort",name:"手写大顶堆 + 堆排序",cat:"sort",freq:"mid",time:"O(n log n)",space:"O(1)",when:"题目要「手写堆」或要求 O(1) 额外空间的 O(n log n) 排序，以及要现场解释上浮下沉时。",pitfall:["建堆必须从 n / 2 - 1 往前下沉，从 0 开始会错乱；从 n / 2 开始又漏掉一层","下沉时孩子下标是 2 * i + 1 与 2 * i + 2，边界都用 < n 判断（n 是堆的有效长度）","每轮把堆顶换到末尾后，堆长度要减 1，否则会把已排好的元素又搅回去"],chapter:"ch05",leetcode:[912,215],java:`class Solution {
  public int[] sortArray(int[] nums) {
    int n = nums.length;
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(nums, i, n);
    for (int end = n - 1; end > 0; end--) {
      swap(nums, 0, end);        // 堆顶换到末尾，堆范围收缩
      siftDown(nums, 0, end);
    }
    return nums;
  }

  private void siftDown(int[] a, int i, int n) {
    while (true) {
      int l = 2 * i + 1, r = l + 1, big = i;
      if (l < n && a[l] > a[big]) big = l;
      if (r < n && a[r] > a[big]) big = r;
      if (big == i) return;
      swap(a, i, big);
      i = big;
    }
  }

  private void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
  }
}`,python:`class Solution:
  def sortArray(self, nums):
    n = len(nums)
    for i in range(n // 2 - 1, -1, -1):
      self.siftDown(nums, i, n)
    for end in range(n - 1, 0, -1):
      nums[0], nums[end] = nums[end], nums[0]   # 堆顶换到末尾
      self.siftDown(nums, 0, end)
    return nums

  def siftDown(self, a, i, n):
    while True:
      big = i
      l, r = 2 * i + 1, 2 * i + 2
      if l < n and a[l] > a[big]:
        big = l
      if r < n and a[r] > a[big]:
        big = r
      if big == i:
        return
      a[i], a[big] = a[big], a[i]
      i = big`,cpp:`#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  vector<int> sortArray(vector<int>& nums) {
    int n = (int) nums.size();
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(nums, i, n);
    for (int end = n - 1; end > 0; end--) {
      swap(nums[0], nums[end]);   // 堆顶换到末尾
      siftDown(nums, 0, end);
    }
    return nums;
  }

private:
  void siftDown(vector<int>& a, int i, int n) {
    while (true) {
      int l = 2 * i + 1, r = l + 1, big = i;
      if (l < n && a[l] > a[big]) big = l;
      if (r < n && a[r] > a[big]) big = r;
      if (big == i) return;
      swap(a[i], a[big]);
      i = big;
    }
  }
};`},{id:"quick-select",name:"快速选择求第 k 大（TopK）",cat:"sort",freq:"high",time:"平均 O(n)，最坏 O(n²)",space:"O(1)",when:"题目只要第 k 大 / TopK 之一而不是整体有序时，用它把 O(n log n) 压到期望 O(n)。",pitfall:["第 k 大对应升序下标 n - k，写成 k - 1 会直接错","随机化 pivot 后先把它换到 hi，再按 pivot 值分区，否则 Lomuto 扫描会漏判","分区返回的是 pivot 落点，收缩时写 lo = i + 1 与 hi = i - 1，不要越过落点"],chapter:"ch05",leetcode:[215,973],java:`class Solution {
  public int findKthLargest(int[] nums, int k) {
    int target = nums.length - k;      // 第 k 大 = 升序下标 n - k
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
      int p = lo + (int) (Math.random() * (hi - lo + 1));
      swap(nums, p, hi);
      int pivot = nums[hi], i = lo;
      for (int j = lo; j < hi; j++) {
        if (nums[j] < pivot) swap(nums, i++, j);
      }
      swap(nums, i, hi);             // pivot 归位到 i
      if (i == target) return nums[i];
      if (i < target) lo = i + 1;
      else hi = i - 1;
    }
    return nums[lo];
  }

  private void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
  }
}`,python:`import random

class Solution:
  def findKthLargest(self, nums, k):
    target = len(nums) - k      # 第 k 大 = 升序下标 n - k
    lo, hi = 0, len(nums) - 1
    while lo < hi:
      p = random.randint(lo, hi)
      nums[p], nums[hi] = nums[hi], nums[p]
      pivot, i = nums[hi], lo
      for j in range(lo, hi):
        if nums[j] < pivot:
          nums[i], nums[j] = nums[j], nums[i]
          i += 1
      nums[i], nums[hi] = nums[hi], nums[i]   # pivot 归位到 i
      if i == target:
        return nums[i]
      if i < target:
        lo = i + 1
      else:
        hi = i - 1
    return nums[lo]`,cpp:`#include <vector>
#include <cstdlib>
#include <algorithm>
using namespace std;

class Solution {
public:
  int findKthLargest(vector<int>& nums, int k) {
    int target = (int) nums.size() - k;   // 第 k 大 = 升序下标 n - k
    int lo = 0, hi = (int) nums.size() - 1;
    while (lo < hi) {
      int p = lo + rand() % (hi - lo + 1);
      swap(nums[p], nums[hi]);
      int pivot = nums[hi], i = lo;
      for (int j = lo; j < hi; j++) {
        if (nums[j] < pivot) swap(nums[i++], nums[j]);
      }
      swap(nums[i], nums[hi]);            // pivot 归位到 i
      if (i == target) return nums[i];
      if (i < target) lo = i + 1;
      else hi = i - 1;
    }
    return nums[lo];
  }
};`},{id:"binary-search",name:"标准二分（闭区间写法）",cat:"binary",freq:"high",time:"O(log n)",space:"O(1)",when:"有序数组里找一个确定值、或答案唯一确定时，闭区间版最好记也最好解释。",pitfall:["闭区间必须 while (lo <= hi)，改成 lo < hi 会漏查最后一个元素","mid 写 (lo + hi) / 2 在 lo、hi 都接近 int 上限时会溢出，用 lo + (hi - lo) / 2","收缩要写 mid + 1 / mid - 1，否则 lo、hi 不动直接死循环","mySqrt 里 mid * mid 必须强转 long，否则 2147483647 直接算错"],chapter:"ch06",leetcode:[704,69,33],java:`class Solution {
  public int search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;   // 闭区间 [lo, hi]
    while (lo <= hi) {
      int mid = lo + (hi - lo) / 2;      // 防溢出
      if (nums[mid] == target) return mid;
      if (nums[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return -1;
  }

  public int mySqrt(int x) {           // 69. 同一闭区间骨架找最大整数根
    int lo = 0, hi = x, ans = 0;
    while (lo <= hi) {
      int mid = lo + (hi - lo) / 2;
      if ((long) mid * mid <= x) {     // 必须转 long，mid * mid 会溢出
        ans = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    return ans;
  }
}`,python:`class Solution:
  def search(self, nums, target):
    lo, hi = 0, len(nums) - 1     # 闭区间 [lo, hi]
    while lo <= hi:
      mid = lo + (hi - lo) // 2   # 防溢出（Python 无所谓，习惯要保留）
      if nums[mid] == target:
        return mid
      if nums[mid] < target:
        lo = mid + 1
      else:
        hi = mid - 1
    return -1

  def mySqrt(self, x):                  # 69. 同一闭区间骨架找最大整数根
    lo, hi, ans = 0, x, 0
    while lo <= hi:
      mid = lo + (hi - lo) // 2
      if mid * mid <= x:
        ans = mid                      # 先记下可行解再往右试探
        lo = mid + 1
      else:
        hi = mid - 1
    return ans`,cpp:`#include <vector>
using namespace std;

class Solution {
public:
  int search(vector<int>& nums, int target) {
    int lo = 0, hi = (int) nums.size() - 1;   // 闭区间 [lo, hi]
    while (lo <= hi) {
      int mid = lo + (hi - lo) / 2;           // 防溢出
      if (nums[mid] == target) return mid;
      if (nums[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return -1;
  }

  int mySqrt(int x) {                         // 69. 同一闭区间骨架找最大整数根
    int lo = 0, hi = x, ans = 0;
    while (lo <= hi) {
      int mid = lo + (hi - lo) / 2;
      if ((long long) mid * mid <= x) {       // 必须转 long long，mid * mid 会溢出
        ans = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    return ans;
  }
};`},{id:"binary-bound",name:"左边界 lower_bound / 右边界 upper_bound",cat:"binary",freq:"high",time:"O(log n)",space:"O(1)",when:"题目要「第一个 >= x 的位置」「插入位置」「目标区间左右端点」时，改用左闭右开的边界版。",pitfall:["左闭右开必须 hi = n、while (lo < hi)，写成 hi = n - 1 会漏掉「插在末尾」的答案","lower_bound 收窄用 nums[mid] < target 才 lo = mid + 1，条件写反会右移结果","返回值是 lo 而不是 lo - 1；调用后要判 lo == n 表示没找到"],chapter:"ch06",leetcode:[34,35,278],java:`class Solution {
  public int lowerBound(int[] nums, int target) {   // 第一个 >= target
    int lo = 0, hi = nums.length;    // 左闭右开 [lo, hi)
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (nums[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  public int upperBound(int[] nums, int target) {   // 第一个 > target
    int lo = 0, hi = nums.length;
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (nums[mid] <= target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
}`,python:`class Solution:
  def lowerBound(self, nums, target):    # 第一个 >= target
    lo, hi = 0, len(nums)                # 左闭右开 [lo, hi)
    while lo < hi:
      mid = lo + (hi - lo) // 2
      if nums[mid] < target:
        lo = mid + 1
      else:
        hi = mid
    return lo

  def upperBound(self, nums, target):    # 第一个 > target
    lo, hi = 0, len(nums)
    while lo < hi:
      mid = lo + (hi - lo) // 2
      if nums[mid] <= target:
        lo = mid + 1
      else:
        hi = mid
    return lo`,cpp:`#include <vector>
using namespace std;

class Solution {
public:
  int lowerBound(vector<int>& nums, int target) {   // 第一个 >= target
    int lo = 0, hi = (int) nums.size();             // 左闭右开 [lo, hi)
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (nums[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  int upperBound(vector<int>& nums, int target) {   // 第一个 > target
    int lo = 0, hi = (int) nums.size();
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (nums[mid] <= target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
};`},{id:"binary-answer",name:"二分答案（分割数组最大值 / 最小速度）",cat:"binary",freq:"mid",time:"O(n log V)，V 为答案值域",space:"O(1)",when:"题目问「最大值最小 / 最小值最大」「能不能在 limit 内完成」时，把答案当变量二分，check 函数只做一遍扫描。",pitfall:["下界不能写 0：分割数组的最大值下界是单元素最大值，珂珂速度下界是 1","check 里的分段计数要从 1 开始（当前正在装的一段），从 0 开始会少数一段","耗时求和要用 long：piles 长度与香蕉数相乘会超 int"],chapter:"ch06",leetcode:[410,875],java:`class Solution {
  public int splitArray(int[] nums, int k) {          // 410. 分割数组的最大值
    int lo = 0, hi = 0;                              // lo 下界=单元素最大值，hi=总和
    for (int x : nums) {
      lo = Math.max(lo, x);
      hi += x;
    }
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (feasible(nums, mid, k)) hi = mid;          // 可行就继续压小
      else lo = mid + 1;
    }
    return lo;
  }

  private boolean feasible(int[] nums, int limit, int k) {
    int cnt = 1, sum = 0;
    for (int x : nums) {
      if (sum + x > limit) {
        cnt++;
        sum = x;
      } else sum += x;
    }
    return cnt <= k;
  }

  public int minEatingSpeed(int[] piles, int h) {     // 875. 同一骨架换 check
    int lo = 1, hi = 0;
    for (int p : piles) hi = Math.max(hi, p);
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (hours(piles, mid) <= h) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  }

  private long hours(int[] piles, int speed) {
    long t = 0;
    for (int p : piles) t += (p + speed - 1) / speed;  // 向上取整
    return t;
  }
}`,python:`class Solution:
  def splitArray(self, nums, k):        # 410. 分割数组的最大值
    lo, hi = max(nums), sum(nums)       # lo 下界=单元素最大值，hi=总和
    while lo < hi:
      mid = lo + (hi - lo) // 2
      if self.feasible(nums, mid, k):
        hi = mid                        # 可行就继续压小
      else:
        lo = mid + 1
    return lo

  def feasible(self, nums, limit, k):
    cnt, total = 1, 0
    for x in nums:
      if total + x > limit:
        cnt += 1
        total = x
      else:
        total += x
    return cnt <= k

  def minEatingSpeed(self, piles, h):   # 875. 同一骨架换 check
    lo, hi = 1, max(piles)
    while lo < hi:
      mid = lo + (hi - lo) // 2
      if self.hours(piles, mid) <= h:
        hi = mid
      else:
        lo = mid + 1
    return lo

  def hours(self, piles, speed):
    return sum((p + speed - 1) // speed for p in piles)   # 向上取整`,cpp:`#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  int splitArray(vector<int>& nums, int k) {            // 410. 分割数组的最大值
    int lo = 0, hi = 0;                                 // lo 下界=单元素最大值，hi=总和
    for (int x : nums) {
      lo = max(lo, x);
      hi += x;
    }
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (feasible(nums, mid, k)) hi = mid;             // 可行就继续压小
      else lo = mid + 1;
    }
    return lo;
  }

  int minEatingSpeed(vector<int>& piles, int h) {       // 875. 同一骨架换 check
    int lo = 1, hi = 0;
    for (int p : piles) hi = max(hi, p);
    while (lo < hi) {
      int mid = lo + (hi - lo) / 2;
      if (hours(piles, mid) <= h) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  }

private:
  bool feasible(vector<int>& nums, int limit, int k) {
    int cnt = 1, total = 0;
    for (int x : nums) {
      if (total + x > limit) {
        cnt++;
        total = x;
      } else total += x;
    }
    return cnt <= k;
  }

  long long hours(vector<int>& piles, int speed) {
    long long t = 0;
    for (int p : piles) t += (p + speed - 1) / speed;   // 向上取整
    return t;
  }
};`},{id:"two-pointers",name:"对撞双指针（有序两数之和 + 三数之和去重）",cat:"pointer",freq:"high",time:"两数 O(n)；三数 O(n²)",space:"O(1)（三数排序占 O(log n) 栈）",when:"数组有序或可以先排序，题目要找「和为定值的组合」时，用左右对撞替换两层循环。",pitfall:["两数之和要求返回 1-based 下标，忘了 +1 直接 WA","三数之和外层必须跳过重复的第一个数，否则结果里整组重复","内层找到解后要同时跳过左右两侧的重复值再 l++ r--，只跳一侧仍会重复"],chapter:"ch01",leetcode:[167,15],java:`import java.util.*;

class Solution {
  public int[] twoSum(int[] numbers, int target) {     // 167. 返回 1-based 下标
    int i = 0, j = numbers.length - 1;
    while (i < j) {
      int sum = numbers[i] + numbers[j];
      if (sum == target) return new int[]{i + 1, j + 1};
      if (sum < target) i++;
      else j--;
    }
    return new int[]{-1, -1};
  }

  public List<List<Integer>> threeSum(int[] nums) {    // 15. 排序 + 对撞 + 去重
    Arrays.sort(nums);
    List<List<Integer>> res = new ArrayList<>();
    for (int i = 0; i + 2 < nums.length; i++) {
      if (i > 0 && nums[i] == nums[i - 1]) continue;   // 第一个数去重
      int l = i + 1, r = nums.length - 1;
      while (l < r) {
        int sum = nums[i] + nums[l] + nums[r];
        if (sum < 0) l++;
        else if (sum > 0) r--;
        else {
          res.add(Arrays.asList(nums[i], nums[l], nums[r]));
          while (l < r && nums[l] == nums[l + 1]) l++;   // 跳重复
          while (l < r && nums[r] == nums[r - 1]) r--;
          l++;
          r--;
        }
      }
    }
    return res;
  }
}`,python:`class Solution:
  def twoSum(self, numbers, target):    # 167. 返回 1-based 下标
    i, j = 0, len(numbers) - 1
    while i < j:
      s = numbers[i] + numbers[j]
      if s == target:
        return [i + 1, j + 1]
      if s < target:
        i += 1
      else:
        j -= 1
    return [-1, -1]

  def threeSum(self, nums):             # 15. 排序 + 对撞 + 去重
    nums.sort()
    res = []
    for i in range(len(nums) - 2):
      if i > 0 and nums[i] == nums[i - 1]:
        continue                        # 第一个数去重
      l, r = i + 1, len(nums) - 1
      while l < r:
        s = nums[i] + nums[l] + nums[r]
        if s < 0:
          l += 1
        elif s > 0:
          r -= 1
        else:
          res.append([nums[i], nums[l], nums[r]])
          while l < r and nums[l] == nums[l + 1]:
            l += 1                      # 跳重复
          while l < r and nums[r] == nums[r - 1]:
            r -= 1
          l += 1
          r -= 1
    return res`,cpp:`#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  vector<int> twoSum(vector<int>& numbers, int target) {     // 167. 返回 1-based 下标
    int i = 0, j = (int) numbers.size() - 1;
    while (i < j) {
      int sum = numbers[i] + numbers[j];
      if (sum == target) return {i + 1, j + 1};
      if (sum < target) i++;
      else j--;
    }
    return {-1, -1};
  }

  vector<vector<int>> threeSum(vector<int>& nums) {          // 15. 排序 + 对撞 + 去重
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    int n = (int) nums.size();
    for (int i = 0; i + 2 < n; i++) {
      if (i > 0 && nums[i] == nums[i - 1]) continue;         // 第一个数去重
      int l = i + 1, r = n - 1;
      while (l < r) {
        int sum = nums[i] + nums[l] + nums[r];
        if (sum < 0) l++;
        else if (sum > 0) r--;
        else {
          res.push_back({nums[i], nums[l], nums[r]});
          while (l < r && nums[l] == nums[l + 1]) l++;       // 跳重复
          while (l < r && nums[r] == nums[r - 1]) r--;
          l++;
          r--;
        }
      }
    }
    return res;
  }
};`},{id:"sliding-window",name:"不定长滑动窗口（最长无重复子串）",cat:"pointer",freq:"high",time:"O(n)",space:"O(字符集大小)",when:"题目要「最长 / 最短的连续子串满足某条件」且窗口扩大后条件单调时，用左右指针一次扫描。",pitfall:["左界只能右移：更新 l = pre + 1 前必须判断 pre >= l，否则窗口会往回退","记录的是字符最后出现下标，不是出现次数；计数型题目才用计数表","长度要在移动 l 之后算 r - l + 1，先算会把重复字符算进去"],chapter:"ch01",leetcode:[3,209,76],java:`import java.util.*;

class Solution {
  public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> last = new HashMap<>();   // 字符 -> 最近一次下标
    int best = 0, l = 0;
    for (int r = 0; r < s.length(); r++) {
      char c = s.charAt(r);
      Integer pre = last.get(c);
      if (pre != null && pre >= l) l = pre + 1;       // 窗口左界只能右移
      last.put(c, r);
      best = Math.max(best, r - l + 1);
    }
    return best;
  }
}`,python:`class Solution:
  def lengthOfLongestSubstring(self, s):
    last = {}                 # 字符 -> 最近一次下标
    best, l = 0, 0
    for r, c in enumerate(s):
      if c in last and last[c] >= l:
        l = last[c] + 1       # 窗口左界只能右移
      last[c] = r
      best = max(best, r - l + 1)
    return best`,cpp:`#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

class Solution {
public:
  int lengthOfLongestSubstring(string s) {
    unordered_map<char, int> last;    // 字符 -> 最近一次下标
    int best = 0, l = 0;
    for (int r = 0; r < (int) s.size(); r++) {
      auto it = last.find(s[r]);
      if (it != last.end() && it->second >= l) l = it->second + 1;   // 左界只能右移
      last[s[r]] = r;
      best = max(best, r - l + 1);
    }
    return best;
  }
};`},{id:"prefix-sum",name:"前缀和 + 差分（区间和与区间加）",cat:"pointer",freq:"mid",time:"预处理 O(n)，每次查询 O(1)",space:"O(n)",when:"题目反复问「区间和」或反复做「区间整体加值」时，前缀和负责查询，差分负责批量修改。",pitfall:["前缀和数组要开 n + 1，pre[0] = 0，sumRange 才不用判 left == 0","区间和取值是 pre[right + 1] - pre[left]，写成 pre[right] - pre[left] 会少一个元素","差分在 r + 1 处减 v 必须先判 r + 1 < n，否则数组越界"],chapter:"ch01",leetcode:[303,560,1109],java:`class NumArray {                       // 303. 区域和检索：前缀和
  private int[] pre;

  public NumArray(int[] nums) {
    pre = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];
  }

  public int sumRange(int left, int right) {
    return pre[right + 1] - pre[left];
  }
}

class Difference {                     // 差分：区间加，最后还原
  private int[] diff;

  public Difference(int[] nums) {
    diff = new int[nums.length];
    diff[0] = nums[0];
    for (int i = 1; i < nums.length; i++) diff[i] = nums[i] - nums[i - 1];
  }

  public void increment(int l, int r, int v) {   // [l, r] 全部 +v
    diff[l] += v;
    if (r + 1 < diff.length) diff[r + 1] -= v;
  }

  public int[] result() {
    int[] res = new int[diff.length];
    res[0] = diff[0];
    for (int i = 1; i < diff.length; i++) res[i] = res[i - 1] + diff[i];
    return res;
  }
}`,python:`class NumArray:                     # 303. 区域和检索：前缀和
  def __init__(self, nums):
    self.pre = [0] * (len(nums) + 1)
    for i, x in enumerate(nums):
      self.pre[i + 1] = self.pre[i] + x

  def sumRange(self, left, right):
    return self.pre[right + 1] - self.pre[left]


class Difference:                   # 差分：区间加，最后还原
  def __init__(self, nums):
    self.diff = [0] * len(nums)
    self.diff[0] = nums[0]
    for i in range(1, len(nums)):
      self.diff[i] = nums[i] - nums[i - 1]

  def increment(self, l, r, v):     # [l, r] 全部 +v
    self.diff[l] += v
    if r + 1 < len(self.diff):
      self.diff[r + 1] -= v

  def result(self):
    res = [0] * len(self.diff)
    res[0] = self.diff[0]
    for i in range(1, len(self.diff)):
      res[i] = res[i - 1] + self.diff[i]
    return res`,cpp:`#include <vector>
using namespace std;

class NumArray {                        // 303. 区域和检索：前缀和
private:
  vector<int> pre;

public:
  NumArray(vector<int>& nums) {
    pre.assign(nums.size() + 1, 0);
    for (int i = 0; i < (int) nums.size(); i++) pre[i + 1] = pre[i] + nums[i];
  }

  int sumRange(int left, int right) {
    return pre[right + 1] - pre[left];
  }
};

class Difference {                      // 差分：区间加，最后还原
private:
  vector<int> diff;

public:
  Difference(vector<int>& nums) {
    diff.assign(nums.size(), 0);
    diff[0] = nums[0];
    for (int i = 1; i < (int) nums.size(); i++) diff[i] = nums[i] - nums[i - 1];
  }

  void increment(int l, int r, int v) {   // [l, r] 全部 +v
    diff[l] += v;
    if (r + 1 < (int) diff.size()) diff[r + 1] -= v;
  }

  vector<int> result() {
    vector<int> res(diff.size());
    res[0] = diff[0];
    for (int i = 1; i < (int) diff.size(); i++) res[i] = res[i - 1] + diff[i];
    return res;
  }
};`},{id:"reverse-list",name:"链表反转（迭代 + 递归）",cat:"link",freq:"high",time:"O(n)",space:"迭代 O(1)，递归 O(n) 栈",when:"链表题的地基：只要涉及改指向、区间反转、K 个一组反转，先默写这三行掉头。",pitfall:["先存 next 再改 cur.next，顺序反了链表就断，next 永远拿不到","返回的是 prev 不是 cur：循环结束时 cur 已经走到 null","递归版写完 head.next.next = head 后必须 head.next = null，否则成环死循环"],chapter:"ch02",leetcode:[206,92],java:`// ListNode 由题目给出：int val; ListNode next;
class Solution {
  public ListNode reverseList(ListNode head) {      // 迭代：三件套
    ListNode prev = null, cur = head;
    while (cur != null) {
      ListNode next = cur.next;
      cur.next = prev;
      prev = cur;
      cur = next;
    }
    return prev;
  }

  public ListNode reverseListRec(ListNode head) {   // 递归：先翻后面再接回
    if (head == null || head.next == null) return head;
    ListNode newHead = reverseListRec(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
  }
}`,python:`# class ListNode: 由题目给出，含 val 与 next
class Solution:
  def reverseList(self, head):        # 迭代：三件套
    prev, cur = None, head
    while cur:
      nxt = cur.next
      cur.next = prev
      prev = cur
      cur = nxt
    return prev

  def reverseListRec(self, head):     # 递归：先翻后面再接回
    if head is None or head.next is None:
      return head
    new_head = self.reverseListRec(head.next)
    head.next.next = head
    head.next = None
    return new_head`,cpp:`// ListNode 由题目给出：int val; ListNode* next;
class Solution {
public:
  ListNode* reverseList(ListNode* head) {       // 迭代：三件套
    ListNode* prev = nullptr;
    ListNode* cur = head;
    while (cur) {
      ListNode* next = cur->next;
      cur->next = prev;
      prev = cur;
      cur = next;
    }
    return prev;
  }

  ListNode* reverseListRec(ListNode* head) {    // 递归：先翻后面再接回
    if (!head || !head->next) return head;
    ListNode* newHead = reverseListRec(head->next);
    head->next->next = head;
    head->next = nullptr;
    return newHead;
  }
};`},{id:"fast-slow",name:"快慢指针（判环 / 找中点 / 找入环点）",cat:"link",freq:"high",time:"O(n)",space:"O(1)",when:"链表判环、求中点、求入环点、拆分链表，一律用快慢指针，别开哈希表。",pitfall:["循环条件是 fast != null && fast.next != null，只判 fast 会在 fast.next.next 处空指针","找中点想取「偶数时的后一个」就让 fast 从 head 起；想取前一个就让 fast 从 head.next 起","入环点要相遇后再开一个指针从 head 同步走，走到相遇即入口，不是直接返回相遇点"],chapter:"ch02",leetcode:[141,142,876],java:`// ListNode 由题目给出：int val; ListNode next;
class Solution {
  public boolean hasCycle(ListNode head) {          // 141. 判环
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
      slow = slow.next;
      fast = fast.next.next;
      if (slow == fast) return true;
    }
    return false;
  }

  public ListNode detectCycle(ListNode head) {      // 142. 入环点
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
      slow = slow.next;
      fast = fast.next.next;
      if (slow == fast) {
        ListNode p = head;                          // 相遇后从头同步走
        while (p != slow) {
          p = p.next;
          slow = slow.next;
        }
        return p;
      }
    }
    return null;
  }

  public ListNode middleNode(ListNode head) {       // 876. 中点（偶数取后一个）
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow;
  }
}`,python:`# class ListNode: 由题目给出
class Solution:
  def hasCycle(self, head):            # 141. 判环
    slow = fast = head
    while fast and fast.next:
      slow = slow.next
      fast = fast.next.next
      if slow is fast:
        return True
    return False

  def detectCycle(self, head):         # 142. 入环点
    slow = fast = head
    while fast and fast.next:
      slow = slow.next
      fast = fast.next.next
      if slow is fast:
        p = head                     # 相遇后从头同步走
        while p is not slow:
          p = p.next
          slow = slow.next
        return p
    return None

  def middleNode(self, head):          # 876. 中点（偶数取后一个）
    slow = fast = head
    while fast and fast.next:
      slow = slow.next
      fast = fast.next.next
    return slow`,cpp:`// ListNode 由题目给出：int val; ListNode* next;
class Solution {
public:
  bool hasCycle(ListNode* head) {               // 141. 判环
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
      slow = slow->next;
      fast = fast->next->next;
      if (slow == fast) return true;
    }
    return false;
  }

  ListNode* detectCycle(ListNode* head) {       // 142. 入环点
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
      slow = slow->next;
      fast = fast->next->next;
      if (slow == fast) {
        ListNode* p = head;                     // 相遇后从头同步走
        while (p != slow) {
          p = p->next;
          slow = slow->next;
        }
        return p;
      }
    }
    return nullptr;
  }

  ListNode* middleNode(ListNode* head) {        // 876. 中点（偶数取后一个）
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
      slow = slow->next;
      fast = fast->next->next;
    }
    return slow;
  }
};`},{id:"merge-two-lists",name:"合并两个有序链表 + 链表归并排序",cat:"link",freq:"high",time:"合并 O(n+m)，排序 O(n log n)",space:"合并 O(1)，排序 O(log n) 栈",when:"现场让你「合并两条有序链表」或「链表排序」时，哑节点 + 归并一套带走，不要尝试快排链表。",pitfall:["必须用 dummy 哨兵，否则要额外分支判断头节点来自哪条链","尾部剩余段要整段接上 tail.next = a != null ? a : b，别用 while 再逐个搬","链表归并用 fast 从 head.next 起、slow 从 head 起，才能保证前半段不比后半段短，避免死递归"],chapter:"ch02",leetcode:[21,148,23],java:`// ListNode 由题目给出：int val; ListNode next;
class Solution {
  public ListNode mergeTwoLists(ListNode a, ListNode b) {   // 21
    ListNode dummy = new ListNode(0), tail = dummy;
    while (a != null && b != null) {
      if (a.val <= b.val) {
        tail.next = a;
        a = a.next;
      } else {
        tail.next = b;
        b = b.next;
      }
      tail = tail.next;
    }
    tail.next = (a != null) ? a : b;      // 剩余整段接上
    return dummy.next;
  }

  public ListNode sortList(ListNode head) {                 // 148
    if (head == null || head.next == null) return head;
    ListNode slow = head, fast = head.next;                 // fast 起点错开
    while (fast != null && fast.next != null) {
      slow = slow.next;
      fast = fast.next.next;
    }
    ListNode mid = slow.next;
    slow.next = null;                                       // 断开成两段
    return mergeTwoLists(sortList(head), sortList(mid));
  }
}`,python:`# class ListNode: 由题目给出
class Solution:
  def mergeTwoLists(self, a, b):        # 21
    dummy = tail = ListNode(0)
    while a and b:
      if a.val <= b.val:
        tail.next = a
        a = a.next
      else:
        tail.next = b
        b = b.next
      tail = tail.next
    tail.next = a if a else b           # 剩余整段接上
    return dummy.next

  def sortList(self, head):             # 148
    if head is None or head.next is None:
      return head
    slow, fast = head, head.next        # fast 起点错开
    while fast and fast.next:
      slow = slow.next
      fast = fast.next.next
    mid = slow.next
    slow.next = None                    # 断开成两段
    return self.mergeTwoLists(self.sortList(head), self.sortList(mid))`,cpp:`// ListNode 由题目给出：int val; ListNode* next;
class Solution {
public:
  ListNode* mergeTwoLists(ListNode* a, ListNode* b) {       // 21
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (a && b) {
      if (a->val <= b->val) {
        tail->next = a;
        a = a->next;
      } else {
        tail->next = b;
        b = b->next;
      }
      tail = tail->next;
    }
    tail->next = a ? a : b;             // 剩余整段接上
    return dummy.next;
  }

  ListNode* sortList(ListNode* head) {                      // 148
    if (!head || !head->next) return head;
    ListNode* slow = head;
    ListNode* fast = head->next;        // fast 起点错开
    while (fast && fast->next) {
      slow = slow->next;
      fast = fast->next->next;
    }
    ListNode* mid = slow->next;
    slow->next = nullptr;               // 断开成两段
    return mergeTwoLists(sortList(head), sortList(mid));
  }
};`},{id:"tree-traverse",name:"二叉树非递归遍历 + 层序",cat:"tree",freq:"high",time:"O(n)",space:"O(h)，层序 O(最大宽度)",when:"面试官说「不用递归写一遍遍历」或者要用层序做 BFS 类题目时，直接背这四段。",pitfall:["前序压栈顺序是「先右后左」，压反了输出就变成根右左","后序非递归用「根右左再反转」的写法，前序版本里的 push 顺序不要照抄","层序每层开始要先把 size = q.size() 固定，循环里再取 size 会把下一层也算进来"],chapter:"ch08",leetcode:[144,94,145,102],java:`import java.util.*;

// TreeNode 由题目给出：int val; TreeNode left, right;
class Solution {
  public List<Integer> preorder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> st = new ArrayDeque<>();
    if (root != null) st.push(root);
    while (!st.isEmpty()) {
      TreeNode cur = st.pop();
      res.add(cur.val);
      if (cur.right != null) st.push(cur.right);   // 先压右，弹出才是左
      if (cur.left != null) st.push(cur.left);
    }
    return res;
  }

  public List<Integer> inorder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> st = new ArrayDeque<>();
    TreeNode cur = root;
    while (cur != null || !st.isEmpty()) {
      while (cur != null) {
        st.push(cur);                              // 一路向左
        cur = cur.left;
      }
      cur = st.pop();
      res.add(cur.val);
      cur = cur.right;
    }
    return res;
  }

  public List<Integer> postorder(TreeNode root) {   // 根右左 -> 反转
    LinkedList<Integer> res = new LinkedList<>();
    Deque<TreeNode> st = new ArrayDeque<>();
    if (root != null) st.push(root);
    while (!st.isEmpty()) {
      TreeNode cur = st.pop();
      res.addFirst(cur.val);
      if (cur.left != null) st.push(cur.left);
      if (cur.right != null) st.push(cur.right);
    }
    return res;
  }

  public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new LinkedList<>();
    q.offer(root);
    while (!q.isEmpty()) {
      int size = q.size();                         // 当前层节点数先固定
      List<Integer> level = new ArrayList<>();
      for (int i = 0; i < size; i++) {
        TreeNode cur = q.poll();
        level.add(cur.val);
        if (cur.left != null) q.offer(cur.left);
        if (cur.right != null) q.offer(cur.right);
      }
      res.add(level);
    }
    return res;
  }
}`,python:`from collections import deque

# class TreeNode: 由题目给出，含 val 与 left 与 right
class Solution:
  def preorder(self, root):
    res, st = [], []
    if root:
      st.append(root)
    while st:
      cur = st.pop()
      res.append(cur.val)
      if cur.right:
        st.append(cur.right)     # 先压右，弹出才是左
      if cur.left:
        st.append(cur.left)
    return res

  def inorder(self, root):
    res, st, cur = [], [], root
    while cur or st:
      while cur:
        st.append(cur)           # 一路向左
        cur = cur.left
      cur = st.pop()
      res.append(cur.val)
      cur = cur.right
    return res

  def postorder(self, root):       # 根右左 -> 反转
    res, st = deque(), []
    if root:
      st.append(root)
    while st:
      cur = st.pop()
      res.appendleft(cur.val)
      if cur.left:
        st.append(cur.left)
      if cur.right:
        st.append(cur.right)
    return list(res)

  def levelOrder(self, root):
    res = []
    if not root:
      return res
    q = deque([root])
    while q:
      size = len(q)              # 当前层节点数先固定
      level = []
      for _ in range(size):
        cur = q.popleft()
        level.append(cur.val)
        if cur.left:
          q.append(cur.left)
        if cur.right:
          q.append(cur.right)
      res.append(level)
    return res`,cpp:`#include <vector>
#include <stack>
#include <queue>
#include <algorithm>
using namespace std;

// TreeNode 由题目给出：int val; TreeNode *left, *right;
class Solution {
public:
  vector<int> preorder(TreeNode* root) {
    vector<int> res;
    stack<TreeNode*> st;
    if (root) st.push(root);
    while (!st.empty()) {
      TreeNode* cur = st.top();
      st.pop();
      res.push_back(cur->val);
      if (cur->right) st.push(cur->right);   // 先压右，弹出才是左
      if (cur->left) st.push(cur->left);
    }
    return res;
  }

  vector<int> inorder(TreeNode* root) {
    vector<int> res;
    stack<TreeNode*> st;
    TreeNode* cur = root;
    while (cur || !st.empty()) {
      while (cur) {
        st.push(cur);                        // 一路向左
        cur = cur->left;
      }
      cur = st.top();
      st.pop();
      res.push_back(cur->val);
      cur = cur->right;
    }
    return res;
  }

  vector<int> postorder(TreeNode* root) {     // 根右左 -> 反转
    vector<int> res;
    stack<TreeNode*> st;
    if (root) st.push(root);
    while (!st.empty()) {
      TreeNode* cur = st.top();
      st.pop();
      res.push_back(cur->val);
      if (cur->left) st.push(cur->left);
      if (cur->right) st.push(cur->right);
    }
    reverse(res.begin(), res.end());
    return res;
  }

  vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
      int size = (int) q.size();             // 当前层节点数先固定
      vector<int> level;
      for (int i = 0; i < size; i++) {
        TreeNode* cur = q.front();
        q.pop();
        level.push_back(cur->val);
        if (cur->left) q.push(cur->left);
        if (cur->right) q.push(cur->right);
      }
      res.push_back(level);
    }
    return res;
  }
};`},{id:"tree-recursion",name:"递归四件套（最大深度 / 最大路径和 / 最近公共祖先）",cat:"tree",freq:"high",time:"O(n)",space:"O(h) 递归栈",when:"树题不知道该写什么时，先问「递归函数返回什么」：深度、单边贡献、子树是否含 p/q，四件套覆盖八成题。",pitfall:["最大路径和里负贡献必须 Math.max(gain, 0) 截断，否则答案是负路径","最大路径和的全局 best 要每次调用重置，LeetCode 多次调用同一对象会串值","LCA 判定是 left != null && right != null 才返回 root，返回时不要用 val 比较"],chapter:"ch08",leetcode:[104,124,236],java:`// TreeNode 由题目给出：int val; TreeNode left, right;
class Solution {
  public int maxDepth(TreeNode root) {                    // 104
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
  }

  private int best = Integer.MIN_VALUE;

  public int maxPathSum(TreeNode root) {                  // 124
    best = Integer.MIN_VALUE;
    gain(root);
    return best;
  }

  private int gain(TreeNode node) {                       // 返回单边最大贡献
    if (node == null) return 0;
    int left = Math.max(gain(node.left), 0);              // 负贡献直接舍弃
    int right = Math.max(gain(node.right), 0);
    best = Math.max(best, node.val + left + right);       // 在此处拐弯
    return node.val + Math.max(left, right);
  }

  public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {   // 236
    if (root == null || root == p || root == q) return root;
    TreeNode left = lowestCommonAncestor(root.left, p, q);
    TreeNode right = lowestCommonAncestor(root.right, p, q);
    if (left != null && right != null) return root;       // 两侧各一个 -> 当前即 LCA
    return left != null ? left : right;
  }
}`,python:`# class TreeNode: 由题目给出
class Solution:
  def maxDepth(self, root):              # 104
    if not root:
      return 0
    return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))

  def maxPathSum(self, root):            # 124
    self.best = float('-inf')
    self.gain(root)
    return self.best

  def gain(self, node):                  # 返回单边最大贡献
    if not node:
      return 0
    left = max(self.gain(node.left), 0)     # 负贡献直接舍弃
    right = max(self.gain(node.right), 0)
    self.best = max(self.best, node.val + left + right)   # 在此处拐弯
    return node.val + max(left, right)

  def lowestCommonAncestor(self, root, p, q):    # 236
    if root is None or root is p or root is q:
      return root
    left = self.lowestCommonAncestor(root.left, p, q)
    right = self.lowestCommonAncestor(root.right, p, q)
    if left and right:
      return root                    # 两侧各一个 -> 当前即 LCA
    return left if left else right`,cpp:`#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

// TreeNode 由题目给出：int val; TreeNode *left, *right;
class Solution {
public:
  int maxDepth(TreeNode* root) {                 // 104
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
  }

  int maxPathSum(TreeNode* root) {               // 124
    best = INT_MIN;
    gain(root);
    return best;
  }

  TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {   // 236
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;              // 两侧各一个 -> 当前即 LCA
    return left ? left : right;
  }

private:
  int best = INT_MIN;

  int gain(TreeNode* node) {                     // 返回单边最大贡献
    if (!node) return 0;
    int left = max(gain(node->left), 0);         // 负贡献直接舍弃
    int right = max(gain(node->right), 0);
    best = max(best, node->val + left + right);  // 在此处拐弯
    return node->val + max(left, right);
  }
};`},{id:"bst-ops",name:"BST 查找 / 插入 / 删除（删除三分支）",cat:"tree",freq:"mid",time:"O(h)",space:"查找插入 O(1)，删除 O(h)",when:"题目给出二叉搜索树、要求「不用递归写」「删除节点」时；删除三分支是面试最爱追问的一题。",pitfall:["删除时「两个儿子都在」必须用右子树最小节点顶替，用左子树最大节点也对但要前后一致","顶替写法 root.val = succ.val 后要递归删掉 succ，只改值不删会造成重复键","插入要保留原 root 返回，返回的是新插入的节点会导致整棵树丢失"],chapter:"ch08",leetcode:[700,701,450],java:`// TreeNode 由题目给出：int val; TreeNode left, right;
class Solution {
  public TreeNode searchBST(TreeNode root, int val) {         // 700
    while (root != null && root.val != val) {
      root = val < root.val ? root.left : root.right;
    }
    return root;
  }

  public TreeNode insertIntoBST(TreeNode root, int val) {     // 701
    if (root == null) return new TreeNode(val);
    TreeNode cur = root;
    while (true) {
      if (val < cur.val) {
        if (cur.left == null) {
          cur.left = new TreeNode(val);
          break;
        }
        cur = cur.left;
      } else {
        if (cur.right == null) {
          cur.right = new TreeNode(val);
          break;
        }
        cur = cur.right;
      }
    }
    return root;
  }

  public TreeNode deleteNode(TreeNode root, int key) {        // 450
    if (root == null) return null;
    if (key < root.val) root.left = deleteNode(root.left, key);
    else if (key > root.val) root.right = deleteNode(root.right, key);
    else {                                                   // 三分支
      if (root.left == null) return root.right;
      if (root.right == null) return root.left;
      TreeNode succ = root.right;                            // 右子树最小节点顶替
      while (succ.left != null) succ = succ.left;
      root.val = succ.val;
      root.right = deleteNode(root.right, succ.val);
    }
    return root;
  }
}`,python:`# class TreeNode: 由题目给出
class Solution:
  def searchBST(self, root, val):        # 700
    while root and root.val != val:
      root = root.left if val < root.val else root.right
    return root

  def insertIntoBST(self, root, val):    # 701
    if not root:
      return TreeNode(val)
    cur = root
    while True:
      if val < cur.val:
        if not cur.left:
          cur.left = TreeNode(val)
          break
        cur = cur.left
      else:
        if not cur.right:
          cur.right = TreeNode(val)
          break
        cur = cur.right
    return root

  def deleteNode(self, root, key):       # 450
    if not root:
      return None
    if key < root.val:
      root.left = self.deleteNode(root.left, key)
    elif key > root.val:
      root.right = self.deleteNode(root.right, key)
    else:                                # 三分支
      if not root.left:
        return root.right
      if not root.right:
        return root.left
      succ = root.right                  # 右子树最小节点顶替
      while succ.left:
        succ = succ.left
      root.val = succ.val
      root.right = self.deleteNode(root.right, succ.val)
    return root`,cpp:`// TreeNode 由题目给出：int val; TreeNode *left, *right;
class Solution {
public:
  TreeNode* searchBST(TreeNode* root, int val) {          // 700
    while (root && root->val != val) {
      root = val < root->val ? root->left : root->right;
    }
    return root;
  }

  TreeNode* insertIntoBST(TreeNode* root, int val) {      // 701
    if (!root) return new TreeNode(val);
    TreeNode* cur = root;
    while (true) {
      if (val < cur->val) {
        if (!cur->left) {
          cur->left = new TreeNode(val);
          break;
        }
        cur = cur->left;
      } else {
        if (!cur->right) {
          cur->right = new TreeNode(val);
          break;
        }
        cur = cur->right;
      }
    }
    return root;
  }

  TreeNode* deleteNode(TreeNode* root, int key) {         // 450
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteNode(root->left, key);
    else if (key > root->val) root->right = deleteNode(root->right, key);
    else {                                                // 三分支
      if (!root->left) return root->right;
      if (!root->right) return root->left;
      TreeNode* succ = root->right;                       // 右子树最小节点顶替
      while (succ->left) succ = succ->left;
      root->val = succ->val;
      root->right = deleteNode(root->right, succ->val);
    }
    return root;
  }
};`},{id:"bfs-grid",name:"网格 BFS（岛屿数量 + 最短路径）",cat:"graph",freq:"high",time:"O(m * n)",space:"O(min(m, n)) 队列",when:"网格四连通计数用 BFS/DFS 都行，但只要问「最少步数」就必须 BFS，别用 DFS 硬凑。",pitfall:["入队时就要标记已访问，只在出队标记会让同一个点重复入队，队列爆掉","岛屿计数要在 grid[i][j] == 1 且未被染色的位置才 cnt++，染色后要改回非 1","最短路的步数放在队列元素里（x, y, step），别用全局变量最后再改，层数会算错"],chapter:"ch09",leetcode:[200,1091,994],java:`import java.util.*;

class Solution {
  private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

  public int numIslands(char[][] grid) {                 // 200
    int m = grid.length, n = grid[0].length, cnt = 0;
    for (int i = 0; i < m; i++) {
      for (int j = 0; j < n; j++) {
        if (grid[i][j] != '1') continue;
        cnt++;
        Queue<int[]> q = new LinkedList<>();
        q.offer(new int[]{i, j});
        grid[i][j] = '0';                                // 入队即标记
        while (!q.isEmpty()) {
          int[] cur = q.poll();
          for (int[] d : DIRS) {
            int x = cur[0] + d[0], y = cur[1] + d[1];
            if (x < 0 || x >= m || y < 0 || y >= n || grid[x][y] != '1') continue;
            grid[x][y] = '0';                            // 入队即标记
            q.offer(new int[]{x, y});
          }
        }
      }
    }
    return cnt;
  }

  public int shortestPathBinaryMatrix(int[][] grid) {    // 1091. 8 方向最短路
    int m = grid.length, n = grid[0].length;
    if (grid[0][0] == 1 || grid[m - 1][n - 1] == 1) return -1;
    Queue<int[]> q = new LinkedList<>();
    q.offer(new int[]{0, 0, 1});                         // {x, y, 步数}
    grid[0][0] = 1;
    while (!q.isEmpty()) {
      int[] cur = q.poll();
      if (cur[0] == m - 1 && cur[1] == n - 1) return cur[2];
      for (int dx = -1; dx <= 1; dx++) {
        for (int dy = -1; dy <= 1; dy++) {
          if (dx == 0 && dy == 0) continue;
          int x = cur[0] + dx, y = cur[1] + dy;
          if (x < 0 || x >= m || y < 0 || y >= n || grid[x][y] == 1) continue;
          grid[x][y] = 1;
          q.offer(new int[]{x, y, cur[2] + 1});
        }
      }
    }
    return -1;
  }
}`,python:`from collections import deque

class Solution:
  DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))

  def numIslands(self, grid):            # 200
    m, n, cnt = len(grid), len(grid[0]), 0
    for i in range(m):
      for j in range(n):
        if grid[i][j] != '1':
          continue
        cnt += 1
        q = deque([(i, j)])
        grid[i][j] = '0'                 # 入队即标记
        while q:
          x, y = q.popleft()
          for dx, dy in self.DIRS:
            nx, ny = x + dx, y + dy
            if 0 <= nx < m and 0 <= ny < n and grid[nx][ny] == '1':
              grid[nx][ny] = '0'         # 入队即标记
              q.append((nx, ny))
    return cnt

  def shortestPathBinaryMatrix(self, grid):   # 1091. 8 方向最短路
    m, n = len(grid), len(grid[0])
    if grid[0][0] or grid[m - 1][n - 1]:
      return -1
    q = deque([(0, 0, 1)])               # (x, y, 步数)
    grid[0][0] = 1
    while q:
      x, y, step = q.popleft()
      if x == m - 1 and y == n - 1:
        return step
      for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
          if dx == 0 and dy == 0:
            continue
          nx, ny = x + dx, y + dy
          if 0 <= nx < m and 0 <= ny < n and grid[nx][ny] == 0:
            grid[nx][ny] = 1
            q.append((nx, ny, step + 1))
    return -1`,cpp:`#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  int numIslands(vector<vector<char>>& grid) {           // 200
    int m = (int) grid.size(), n = (int) grid[0].size(), cnt = 0;
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    for (int i = 0; i < m; i++) {
      for (int j = 0; j < n; j++) {
        if (grid[i][j] != '1') continue;
        cnt++;
        queue<pair<int, int>> q;
        q.push({i, j});
        grid[i][j] = '0';                                // 入队即标记
        while (!q.empty()) {
          auto [x, y] = q.front();
          q.pop();
          for (auto& d : dirs) {
            int nx = x + d[0], ny = y + d[1];
            if (nx < 0 || nx >= m || ny < 0 || ny >= n || grid[nx][ny] != '1') continue;
            grid[nx][ny] = '0';                          // 入队即标记
            q.push({nx, ny});
          }
        }
      }
    }
    return cnt;
  }

  int shortestPathBinaryMatrix(vector<vector<int>>& grid) {   // 1091. 8 方向最短路
    int m = (int) grid.size(), n = (int) grid[0].size();
    if (grid[0][0] == 1 || grid[m - 1][n - 1] == 1) return -1;
    queue<vector<int>> q;
    q.push({0, 0, 1});                                   // {x, y, 步数}
    grid[0][0] = 1;
    while (!q.empty()) {
      vector<int> cur = q.front();
      q.pop();
      if (cur[0] == m - 1 && cur[1] == n - 1) return cur[2];
      for (int dx = -1; dx <= 1; dx++) {
        for (int dy = -1; dy <= 1; dy++) {
          if (dx == 0 && dy == 0) continue;
          int x = cur[0] + dx, y = cur[1] + dy;
          if (x < 0 || x >= m || y < 0 || y >= n || grid[x][y] == 1) continue;
          grid[x][y] = 1;
          q.push({x, y, cur[2] + 1});
        }
      }
    }
    return -1;
  }
};`},{id:"dfs-backtrack",name:"回溯模板（子集 / 排列 / 组合 + 剪枝）",cat:"graph",freq:"high",time:"子集组合 O(2^n * n)，排列 O(n! * n)",space:"O(n) 递归栈 + O(n) 路径",when:"题目问「所有方案」「枚举组合/排列/棋盘」时，一律用「选择 - 递归 - 撤销」三段式，答案加在正确的位置。",pitfall:["子集是每个节点都收结果，排列和组合是到达叶子（path.size() == 目标）才收","递归后必须撤销选择（path.remove 与 used[i] = false），漏一句就得到满屏重复答案","组合剪枝上界是 i <= n - (k - path.size()) + 1，写成 i <= n 会多搜大量废枝"],chapter:"ch09",leetcode:[78,46,77],java:`import java.util.*;

class Solution {
  public List<List<Integer>> subsets(int[] nums) {            // 78
    List<List<Integer>> res = new ArrayList<>();
    subsetDfs(nums, 0, new ArrayList<>(), res);
    return res;
  }

  private void subsetDfs(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
    res.add(new ArrayList<>(path));                           // 每个节点都是解
    for (int i = start; i < nums.length; i++) {
      path.add(nums[i]);
      subsetDfs(nums, i + 1, path, res);                      // i + 1：不重复用自身
      path.remove(path.size() - 1);                           // 撤销
    }
  }

  public List<List<Integer>> permute(int[] nums) {            // 46
    List<List<Integer>> res = new ArrayList<>();
    permuteDfs(nums, new boolean[nums.length], new ArrayList<>(), res);
    return res;
  }

  private void permuteDfs(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
    if (path.size() == nums.length) {
      res.add(new ArrayList<>(path));                         // 叶子才收
      return;
    }
    for (int i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.add(nums[i]);
      permuteDfs(nums, used, path, res);
      path.remove(path.size() - 1);                           // 撤销
      used[i] = false;
    }
  }

  public List<List<Integer>> combine(int n, int k) {          // 77
    List<List<Integer>> res = new ArrayList<>();
    combineDfs(n, k, 1, new ArrayList<>(), res);
    return res;
  }

  private void combineDfs(int n, int k, int start, List<Integer> path, List<List<Integer>> res) {
    if (path.size() == k) {
      res.add(new ArrayList<>(path));
      return;
    }
    for (int i = start; i <= n - (k - path.size()) + 1; i++) {  // 剩余不够就剪
      path.add(i);
      combineDfs(n, k, i + 1, path, res);
      path.remove(path.size() - 1);
    }
  }
}`,python:`class Solution:
  def subsets(self, nums):               # 78
    res = []
    self.subsetDfs(nums, 0, [], res)
    return res

  def subsetDfs(self, nums, start, path, res):
    res.append(list(path))               # 每个节点都是解
    for i in range(start, len(nums)):
      path.append(nums[i])
      self.subsetDfs(nums, i + 1, path, res)   # i + 1：不重复用自身
      path.pop()                         # 撤销

  def permute(self, nums):               # 46
    res = []
    self.permuteDfs(nums, [False] * len(nums), [], res)
    return res

  def permuteDfs(self, nums, used, path, res):
    if len(path) == len(nums):
      res.append(list(path))             # 叶子才收
      return
    for i in range(len(nums)):
      if used[i]:
        continue
      used[i] = True
      path.append(nums[i])
      self.permuteDfs(nums, used, path, res)
      path.pop()                         # 撤销
      used[i] = False

  def combine(self, n, k):               # 77
    res = []
    self.combineDfs(n, k, 1, [], res)
    return res

  def combineDfs(self, n, k, start, path, res):
    if len(path) == k:
      res.append(list(path))
      return
    for i in range(start, n - (k - len(path)) + 2):   # 剩余不够就剪
      path.append(i)
      self.combineDfs(n, k, i + 1, path, res)
      path.pop()`,cpp:`#include <vector>
using namespace std;

class Solution {
public:
  vector<vector<int>> subsets(vector<int>& nums) {              // 78
    vector<vector<int>> res;
    vector<int> path;
    subsetDfs(nums, 0, path, res);
    return res;
  }

  vector<vector<int>> permute(vector<int>& nums) {              // 46
    vector<vector<int>> res;
    vector<int> path;
    vector<bool> used(nums.size(), false);
    permuteDfs(nums, used, path, res);
    return res;
  }

  vector<vector<int>> combine(int n, int k) {                   // 77
    vector<vector<int>> res;
    vector<int> path;
    combineDfs(n, k, 1, path, res);
    return res;
  }

private:
  void subsetDfs(vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);                                        // 每个节点都是解
    for (int i = start; i < (int) nums.size(); i++) {
      path.push_back(nums[i]);
      subsetDfs(nums, i + 1, path, res);                        // i + 1：不重复用自身
      path.pop_back();                                          // 撤销
    }
  }

  void permuteDfs(vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& res) {
    if (path.size() == nums.size()) {
      res.push_back(path);                                      // 叶子才收
      return;
    }
    for (int i = 0; i < (int) nums.size(); i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push_back(nums[i]);
      permuteDfs(nums, used, path, res);
      path.pop_back();                                          // 撤销
      used[i] = false;
    }
  }

  void combineDfs(int n, int k, int start, vector<int>& path, vector<vector<int>>& res) {
    if ((int) path.size() == k) {
      res.push_back(path);
      return;
    }
    for (int i = start; i <= n - (k - (int) path.size()) + 1; i++) {   // 剩余不够就剪
      path.push_back(i);
      combineDfs(n, k, i + 1, path, res);
      path.pop_back();
    }
  }
};`},{id:"topo-sort",name:"Kahn 拓扑排序（含环检测）",cat:"graph",freq:"mid",time:"O(V + E)",space:"O(V + E)",when:"题目出现「先修课程」「依赖顺序」「能否排完」时，用入度队列版；顺手用出队个数判断有没有环。",pitfall:["建边方向要统一：把 prerequisites 的 (a, b) 建成 b -> a 并给 a 计入度，反了就永远出不了队","入度减到 0 才入队，写成 <= 0 会把入度算错的节点也塞进去","判环靠「出队个数 == 节点数」，不要另外再写一遍 DFS 染色"],chapter:"ch09",leetcode:[207,210],java:`import java.util.*;

class Solution {
  public int[] findOrder(int numCourses, int[][] prerequisites) {   // 210
    List<List<Integer>> g = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) g.add(new ArrayList<>());
    int[] indeg = new int[numCourses];
    for (int[] p : prerequisites) {
      g.get(p[1]).add(p[0]);           // p[1] -> p[0]
      indeg[p[0]]++;
    }
    Deque<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < numCourses; i++) {
      if (indeg[i] == 0) q.offer(i);
    }
    int[] order = new int[numCourses];
    int idx = 0;
    while (!q.isEmpty()) {
      int cur = q.poll();
      order[idx++] = cur;
      for (int nxt : g.get(cur)) {
        if (--indeg[nxt] == 0) q.offer(nxt);
      }
    }
    return idx == numCourses ? order : new int[0];   // 出队不足 = 有环
  }

  public boolean canFinish(int numCourses, int[][] prerequisites) {  // 207
    return findOrder(numCourses, prerequisites).length == numCourses;
  }
}`,python:`from collections import deque

class Solution:
  def findOrder(self, numCourses, prerequisites):   # 210
    g = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for a, b in prerequisites:
      g[b].append(a)                # b -> a
      indeg[a] += 1
    q = deque([i for i in range(numCourses) if indeg[i] == 0])
    order = []
    while q:
      cur = q.popleft()
      order.append(cur)
      for nxt in g[cur]:
        indeg[nxt] -= 1
        if indeg[nxt] == 0:
          q.append(nxt)
    return order if len(order) == numCourses else []   # 出队不足 = 有环

  def canFinish(self, numCourses, prerequisites):   # 207
    return len(self.findOrder(numCourses, prerequisites)) == numCourses`,cpp:`#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {   // 210
    vector<vector<int>> g(numCourses);
    vector<int> indeg(numCourses, 0);
    for (auto& p : prerequisites) {
      g[p[1]].push_back(p[0]);         // p[1] -> p[0]
      indeg[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++) {
      if (indeg[i] == 0) q.push(i);
    }
    vector<int> order;
    while (!q.empty()) {
      int cur = q.front();
      q.pop();
      order.push_back(cur);
      for (int nxt : g[cur]) {
        if (--indeg[nxt] == 0) q.push(nxt);
      }
    }
    if ((int) order.size() != numCourses) return {};   // 出队不足 = 有环
    return order;
  }

  bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {   // 207
    return (int) findOrder(numCourses, prerequisites).size() == numCourses;
  }
};`},{id:"union-find",name:"并查集（路径压缩 + 按秩合并）",cat:"graph",freq:"mid",time:"近似 O(1) 每次操作",space:"O(n)",when:"题目在问「是否连通 / 归成几个集合 / 多余的边」，且只增不删时，并查集比建图 DFS 更短更快。",pitfall:["find 里必须写 parent[x] = find(parent[x])，只做循环不压缩会退化成链","合并前要先比较 find(a) != find(b)，同一集合再 union 会让计数多减一次","parent 初始化 parent[i] = i，漏掉就有节点的根是 0，整片连错"],chapter:"ch09",leetcode:[547,684],java:`class Solution {
  private int[] parent;
  private int[] rank;

  private int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);   // 路径压缩
    return parent[x];
  }

  private void union(int a, int b) {                   // 按秩合并
    int ra = find(a), rb = find(b);
    if (ra == rb) return;
    if (rank[ra] < rank[rb]) parent[ra] = rb;
    else if (rank[ra] > rank[rb]) parent[rb] = ra;
    else {
      parent[rb] = ra;
      rank[ra]++;
    }
  }

  public int findCircleNum(int[][] isConnected) {      // 547. 省份数量
    int n = isConnected.length;
    parent = new int[n];
    rank = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    int cnt = n;
    for (int i = 0; i < n; i++) {
      for (int j = i + 1; j < n; j++) {
        if (isConnected[i][j] == 1 && find(i) != find(j)) {
          union(i, j);
          cnt--;
        }
      }
    }
    return cnt;
  }
}`,python:`class Solution:
  def findCircleNum(self, isConnected):        # 547. 省份数量
    n = len(isConnected)
    self.parent = list(range(n))
    self.rank = [0] * n
    cnt = n
    for i in range(n):
      for j in range(i + 1, n):
        if isConnected[i][j] == 1 and self.find(i) != self.find(j):
          self.union(i, j)
          cnt -= 1
    return cnt

  def find(self, x):
    if self.parent[x] != x:
      self.parent[x] = self.find(self.parent[x])   # 路径压缩
    return self.parent[x]

  def union(self, a, b):                       # 按秩合并
    ra, rb = self.find(a), self.find(b)
    if ra == rb:
      return
    if self.rank[ra] < self.rank[rb]:
      self.parent[ra] = rb
    elif self.rank[ra] > self.rank[rb]:
      self.parent[rb] = ra
    else:
      self.parent[rb] = ra
      self.rank[ra] += 1`,cpp:`#include <vector>
using namespace std;

class Solution {
public:
  int findCircleNum(vector<vector<int>>& isConnected) {   // 547. 省份数量
    int n = (int) isConnected.size();
    parent.assign(n, 0);
    rk.assign(n, 0);
    for (int i = 0; i < n; i++) parent[i] = i;
    int cnt = n;
    for (int i = 0; i < n; i++) {
      for (int j = i + 1; j < n; j++) {
        if (isConnected[i][j] == 1 && find(i) != find(j)) {
          unionSet(i, j);
          cnt--;
        }
      }
    }
    return cnt;
  }

private:
  vector<int> parent;
  vector<int> rk;

  int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);   // 路径压缩
    return parent[x];
  }

  void unionSet(int a, int b) {                        // 按秩合并
    int ra = find(a), rb = find(b);
    if (ra == rb) return;
    if (rk[ra] < rk[rb]) parent[ra] = rb;
    else if (rk[ra] > rk[rb]) parent[rb] = ra;
    else {
      parent[rb] = ra;
      rk[ra]++;
    }
  }
};`},{id:"monotonic-stack",name:"单调栈（下一个更大元素 + 柱状图最大矩形）",cat:"stack",freq:"high",time:"O(n)",space:"O(n)",when:"题目问「下一个更大 / 更小」「左右第一个比它小的位置」「最大矩形」时，栈里存下标，出栈时结算。",pitfall:["栈里存的是下标不是值：结算时要回去取 nums[st.peek()]，柱状图还要靠下标算宽度","柱状图末尾要补一个 0（循环到 i == n 时高度视作 0），否则栈里剩下的柱子永远不会被结算","宽度是 i - left - 1，left 为栈顶下标（栈空取 -1），写成 i - left 会多算一格"],chapter:"ch03",leetcode:[503,84,739],java:`import java.util.*;

class Solution {
  public int[] nextGreaterElements(int[] nums) {      // 503. 循环数组
    int n = nums.length;
    int[] res = new int[n];
    Arrays.fill(res, -1);
    Deque<Integer> st = new ArrayDeque<>();           // 存下标，值单调递减
    for (int i = 0; i < 2 * n; i++) {
      int cur = nums[i % n];
      while (!st.isEmpty() && nums[st.peek()] < cur) res[st.pop()] = cur;
      if (i < n) st.push(i);                          // 只把真实下标入栈
    }
    return res;
  }

  public int largestRectangleArea(int[] heights) {    // 84. 柱状图最大矩形
    int n = heights.length, best = 0;
    Deque<Integer> st = new ArrayDeque<>();           // 存下标，值单调递增
    for (int i = 0; i <= n; i++) {
      int cur = (i == n) ? 0 : heights[i];            // 末尾补 0 清栈
      while (!st.isEmpty() && heights[st.peek()] > cur) {
        int h = heights[st.pop()];
        int left = st.isEmpty() ? -1 : st.peek();
        best = Math.max(best, h * (i - left - 1));
      }
      st.push(i);
    }
    return best;
  }
}`,python:`class Solution:
  def nextGreaterElements(self, nums):        # 503. 循环数组
    n = len(nums)
    res = [-1] * n
    st = []                                   # 存下标，值单调递减
    for i in range(2 * n):
      cur = nums[i % n]
      while st and nums[st[-1]] < cur:
        res[st.pop()] = cur
      if i < n:
        st.append(i)                          # 只把真实下标入栈
    return res

  def largestRectangleArea(self, heights):    # 84. 柱状图最大矩形
    n = len(heights)
    best = 0
    st = []                                   # 存下标，值单调递增
    for i in range(n + 1):
      cur = 0 if i == n else heights[i]       # 末尾补 0 清栈
      while st and heights[st[-1]] > cur:
        h = heights[st.pop()]
        left = st[-1] if st else -1
        best = max(best, h * (i - left - 1))
      st.append(i)
    return best`,cpp:`#include <vector>
#include <stack>
#include <algorithm>
using namespace std;

class Solution {
public:
  vector<int> nextGreaterElements(vector<int>& nums) {     // 503. 循环数组
    int n = (int) nums.size();
    vector<int> res(n, -1);
    stack<int> st;                                        // 存下标，值单调递减
    for (int i = 0; i < 2 * n; i++) {
      int cur = nums[i % n];
      while (!st.empty() && nums[st.top()] < cur) {
        res[st.top()] = cur;
        st.pop();
      }
      if (i < n) st.push(i);                              // 只把真实下标入栈
    }
    return res;
  }

  int largestRectangleArea(vector<int>& heights) {        // 84. 柱状图最大矩形
    int n = (int) heights.size(), best = 0;
    stack<int> st;                                        // 存下标，值单调递增
    for (int i = 0; i <= n; i++) {
      int cur = (i == n) ? 0 : heights[i];                // 末尾补 0 清栈
      while (!st.empty() && heights[st.top()] > cur) {
        int h = heights[st.top()];
        st.pop();
        int left = st.empty() ? -1 : st.top();
        best = max(best, h * (i - left - 1));
      }
      st.push(i);
    }
    return best;
  }
};`},{id:"lru-cache",name:"LRU（哈希 + 双向链表）",cat:"design",freq:"high",time:"get / put 均 O(1)",space:"O(capacity)",when:"一面高频设计题：手写 LRU。哈希给定位，双向链表给顺序，哨兵节点省掉所有空指针判断。",pitfall:["淘汰时必须先从链表摘掉再从 map 删除，且要先存下 tail.prev 的 key，摘完就取不到了","put 一个已存在的 key 只更新值并前移，不能再新建节点，否则 map 里留旧节点","addToHead 里顺序是「先接新节点的两个指针，再改邻居的指针」，先改邻居会丢链"],chapter:"ch04",leetcode:[146],java:`import java.util.*;

class LRUCache {
  private class Node {
    int key, val;
    Node prev, next;
    Node(int key, int val) {
      this.key = key;
      this.val = val;
    }
  }

  private final Map<Integer, Node> map = new HashMap<>();
  private final Node head = new Node(0, 0);          // 哨兵：head 侧为最近使用
  private final Node tail = new Node(0, 0);
  private final int cap;

  public LRUCache(int capacity) {
    this.cap = capacity;
    head.next = tail;
    tail.prev = head;
  }

  public int get(int key) {
    Node node = map.get(key);
    if (node == null) return -1;
    moveToHead(node);
    return node.val;
  }

  public void put(int key, int value) {
    Node node = map.get(key);
    if (node != null) {                              // 已存在：只更新并前移
      node.val = value;
      moveToHead(node);
      return;
    }
    if (map.size() == cap) {                         // 先淘汰尾部
      Node last = tail.prev;
      remove(last);
      map.remove(last.key);
    }
    node = new Node(key, value);
    map.put(key, node);
    addToHead(node);
  }

  private void addToHead(Node node) {
    node.next = head.next;
    node.prev = head;
    head.next.prev = node;
    head.next = node;
  }

  private void remove(Node node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  private void moveToHead(Node node) {
    remove(node);
    addToHead(node);
  }
}`,python:`class Node:
  def __init__(self, key=0, val=0):
    self.key = key
    self.val = val
    self.prev = None
    self.next = None


class LRUCache:
  def __init__(self, capacity):
    self.cap = capacity
    self.map = {}
    self.head = Node()        # 哨兵：head 侧为最近使用
    self.tail = Node()
    self.head.next = self.tail
    self.tail.prev = self.head

  def get(self, key):
    node = self.map.get(key)
    if node is None:
      return -1
    self.moveToHead(node)
    return node.val

  def put(self, key, value):
    node = self.map.get(key)
    if node is not None:              # 已存在：只更新并前移
      node.val = value
      self.moveToHead(node)
      return
    if len(self.map) == self.cap:     # 先淘汰尾部
      last = self.tail.prev
      self.remove(last)
      del self.map[last.key]
    node = Node(key, value)
    self.map[key] = node
    self.addToHead(node)

  def addToHead(self, node):
    node.next = self.head.next
    node.prev = self.head
    self.head.next.prev = node
    self.head.next = node

  def remove(self, node):
    node.prev.next = node.next
    node.next.prev = node.prev

  def moveToHead(self, node):
    self.remove(node)
    self.addToHead(node)`,cpp:`#include <unordered_map>
using namespace std;

struct Node {
  int key, val;
  Node* prev;
  Node* next;
  Node(int k, int v) : key(k), val(v), prev(nullptr), next(nullptr) {}
};

class LRUCache {
public:
  LRUCache(int capacity) : cap(capacity) {
    head = new Node(0, 0);            // 哨兵：head 侧为最近使用
    tail = new Node(0, 0);
    head->next = tail;
    tail->prev = head;
  }

  int get(int key) {
    auto it = map.find(key);
    if (it == map.end()) return -1;
    moveToHead(it->second);
    return it->second->val;
  }

  void put(int key, int value) {
    auto it = map.find(key);
    if (it != map.end()) {            // 已存在：只更新并前移
      it->second->val = value;
      moveToHead(it->second);
      return;
    }
    if ((int) map.size() == cap) {    // 先淘汰尾部
      Node* last = tail->prev;
      remove(last);
      map.erase(last->key);
      delete last;
    }
    Node* node = new Node(key, value);
    map[key] = node;
    addToHead(node);
  }

private:
  int cap;
  unordered_map<int, Node*> map;
  Node* head;
  Node* tail;

  void addToHead(Node* node) {
    node->next = head->next;
    node->prev = head;
    head->next->prev = node;
    head->next = node;
  }

  void remove(Node* node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
  }

  void moveToHead(Node* node) {
    remove(node);
    addToHead(node);
  }
};`},{id:"kmp",name:"KMP（前缀函数 + 字符串匹配）",cat:"string",freq:"low",time:"O(n + m)",space:"O(m)",when:"题目明确要求「不许用 indexOf」「O(n) 子串匹配」，或者要靠前缀函数求「重复子串 / 最短循环节」时再掏出来。",pitfall:["失配回退是 j = pi[j - 1]，不是 j = pi[j]，写成后者会越过边界","回退必须用 while 而不是 if：可能连续回退好几层","pi 从 i = 1 开始算，pi[0] 恒为 0；匹配成功后返回 i - m + 1，写成 i - m 差一位"],chapter:"ch11",leetcode:[28,459],java:`class Solution {
  public int strStr(String haystack, String needle) {   // 28
    int n = haystack.length(), m = needle.length();
    if (m == 0) return 0;
    int[] pi = buildPi(needle);                        // pi[i] = 前缀同时也是后缀的最长长度
    int j = 0;
    for (int i = 0; i < n; i++) {
      while (j > 0 && haystack.charAt(i) != needle.charAt(j)) j = pi[j - 1];   // 失配回退
      if (haystack.charAt(i) == needle.charAt(j)) j++;
      if (j == m) return i - m + 1;
    }
    return -1;
  }

  private int[] buildPi(String p) {
    int m = p.length();
    int[] pi = new int[m];
    int j = 0;
    for (int i = 1; i < m; i++) {
      while (j > 0 && p.charAt(i) != p.charAt(j)) j = pi[j - 1];
      if (p.charAt(i) == p.charAt(j)) j++;
      pi[i] = j;
    }
    return pi;
  }
}`,python:`class Solution:
  def strStr(self, haystack, needle):      # 28
    n, m = len(haystack), len(needle)
    if m == 0:
      return 0
    pi = self.buildPi(needle)              # pi[i] = 前缀同时也是后缀的最长长度
    j = 0
    for i in range(n):
      while j > 0 and haystack[i] != needle[j]:
        j = pi[j - 1]                      # 失配回退
      if haystack[i] == needle[j]:
        j += 1
      if j == m:
        return i - m + 1
    return -1

  def buildPi(self, p):
    m = len(p)
    pi = [0] * m
    j = 0
    for i in range(1, m):
      while j > 0 and p[i] != p[j]:
        j = pi[j - 1]
      if p[i] == p[j]:
        j += 1
      pi[i] = j
    return pi`,cpp:`#include <string>
#include <vector>
using namespace std;

class Solution {
public:
  int strStr(string haystack, string needle) {          // 28
    int n = (int) haystack.size(), m = (int) needle.size();
    if (m == 0) return 0;
    vector<int> pi = buildPi(needle);                   // pi[i] = 前缀同时也是后缀的最长长度
    int j = 0;
    for (int i = 0; i < n; i++) {
      while (j > 0 && haystack[i] != needle[j]) j = pi[j - 1];   // 失配回退
      if (haystack[i] == needle[j]) j++;
      if (j == m) return i - m + 1;
    }
    return -1;
  }

private:
  vector<int> buildPi(const string& p) {
    int m = (int) p.size();
    vector<int> pi(m, 0);
    int j = 0;
    for (int i = 1; i < m; i++) {
      while (j > 0 && p[i] != p[j]) j = pi[j - 1];
      if (p[i] == p[j]) j++;
      pi[i] = j;
    }
    return pi;
  }
};`}],x={high:{label:"高频",color:"green"},mid:{label:"中频",color:"amber"},low:{label:"低频",color:"violet"}},m=[{key:"java",label:"Java",hl:"java"},{key:"python",label:"Python",hl:"py"},{key:"cpp",label:"C++",hl:"cpp"}],T=()=>{const l=d.length,o=d.filter(n=>n.freq==="high").length,g=d.reduce((n,a)=>n+(a.java||"").split(`
`).length,0);return[["模板",`${l} 个`,"cyan"],["高频必背",`${o} 个`,"green"],["Java 代码量",`${g} 行`,"violet"]]};function C(l){let o="all",g="",n="java";const a=new Set(["quick-sort"]);l.innerHTML=`
    <div class="page-enter">
      <header class="tpl-hero">
        <div class="hero-eyebrow"><span class="dot"></span> 手撕环节 · 面试前 30 分钟过一遍</div>
        <h1>手撕模板墙</h1>
        <p class="hero-sub">
          23 个模板，全部是能在白板/记事本里现场默写、并直接通过 LeetCode 的完整实现。
          默认给 Java（国内校招主语言），可切 Python / C++。每个模板都写了「什么时候掏出来」和「最容易挂的地方」。
        </p>
        <div class="hero-meta">
          ${T().map(([e,t,i])=>`<span class="stat-pill">${e} <b class="t-${i}">${t}</b></span>`).join("")}
        </div>
      </header>

      <div class="tpl-toolbar">
        <div class="tpl-search">
          <input type="search" data-q placeholder="搜模板名、易错点、题号…" aria-label="搜索模板" />
        </div>
        <div class="tpl-langs" role="tablist" aria-label="代码语言">
          ${m.map(e=>`<button class="lang-tab ${e.key===n?"active":""}" data-lang="${e.key}" role="tab" aria-selected="${e.key===n}">${e.label}</button>`).join("")}
        </div>
      </div>

      <div class="tpl-cats" role="tablist" aria-label="模板分类">
        <button class="chip ${o==="all"?"active":""}" data-cat="all">全部 <i>${d.length}</i></button>
        ${v.map(e=>{const t=d.filter(i=>i.cat===e.key).length;return`<button class="chip ${o===e.key?"active":""}" data-cat="${e.key}">${u(e.name)} <i>${t}</i></button>`}).join("")}
      </div>

      <div class="tpl-list" data-list></div>
    </div>
  `;const f=l.querySelector("[data-list]"),w=l.querySelector("[data-q]");function y(e){const t=L.get(e.chapter),i=x[e.freq]||x.mid,s=a.has(e.id),h=e[n]||"",N=h.split(`
`).length;return`
      <article class="tpl-card ${s?"open":""}" data-id="${e.id}">
        <div class="tpl-head" data-toggle="${e.id}">
          <div class="tpl-title-row">
            <h3>${u(e.name)}</h3>
            <span class="badge ${i.color}">${i.label}</span>
            <span class="badge">${u((v.find(r=>r.key===e.cat)||{}).name||"")}</span>
            <span class="tpl-spacer"></span>
            <span class="tpl-toggle">${s?"收起 −":"展开代码 +"}</span>
          </div>
          <p class="tpl-when">${u(e.when)}</p>
          <div class="tpl-foot">
            <span class="mono muted">时间 ${u(e.time)}</span>
            <span class="mono muted">空间 ${u(e.space)}</span>
            ${t?`<a class="badge cyan" href="#/ch/${t.slug}" style="text-decoration:none">去看第 ${t.num} 章动画 →</a>`:""}
            ${(e.leetcode||[]).map(r=>`<a class="tpl-lc" href="${S(r)}" target="_blank" rel="noopener noreferrer">LC ${r}</a>`).join("")}
          </div>
        </div>
        ${s?`<div class="tpl-pits">
                <div class="tpl-pits-title">最容易挂的地方</div>
                <ul>${(e.pitfall||[]).map(r=>`<li>${u(r)}</li>`).join("")}</ul>
              </div>
              <div class="tpl-code-wrap">
                <div class="code-card-head">
                  <div class="dots"><i></i><i></i><i></i></div>
                  <span class="badge">${m.find(r=>r.key===n).label} · ${N} 行</span>
                  <span class="tpl-spacer"></span>
                  <button class="btn btn-ghost btn-sm" data-copy="${e.id}">${j.copy}<span>复制</span></button>
                  ${m.filter(r=>r.key!==n).map(r=>`<button class="btn btn-ghost btn-sm" data-switch="${e.id}:${r.key}">切到 ${r.label}</button>`).join("")}
                </div>
                <pre class="tpl-code">${q(h,m.find(r=>r.key===n).hl)}</pre>
              </div>`:""}
      </article>
    `}function k(){const e=g.trim().toLowerCase();return d.filter(t=>o!=="all"&&t.cat!==o?!1:e?[t.name,t.when,t.time,...t.pitfall||[],`lc${(t.leetcode||[]).join(" lc")}`].join(" ").toLowerCase().includes(e):!0)}function c(){const e=k();if(!e.length){f.innerHTML='<div class="empty-state"><div class="big">∅</div><p>没有匹配的模板，换个关键词试试。</p></div>';return}const t=v.map(s=>s.key),i={high:0,mid:1,low:2};e.sort((s,h)=>(i[s.freq]??1)-(i[h.freq]??1)||t.indexOf(s.cat)-t.indexOf(h.cat)),f.innerHTML=e.map(y).join("")}function p(){f.querySelectorAll("[data-toggle]").forEach(e=>{e.addEventListener("click",t=>{if(t.target.closest("a"))return;const i=e.dataset.toggle;a.has(i)?a.delete(i):a.add(i),c(),p()})}),f.querySelectorAll("[data-copy]").forEach(e=>{e.addEventListener("click",async()=>{const t=d.find(i=>i.id===e.dataset.copy);try{await navigator.clipboard.writeText(t[n]||""),b("已复制 "+m.find(i=>i.key===n).label+" 版本")}catch{b("浏览器拒绝了复制权限","bad")}})}),f.querySelectorAll("[data-switch]").forEach(e=>{e.addEventListener("click",()=>{const[t,i]=e.dataset.switch.split(":");n=i,a.add(t),l.querySelectorAll("[data-lang]").forEach(s=>{s.classList.toggle("active",s.dataset.lang===n),s.setAttribute("aria-selected",String(s.dataset.lang===n))}),c(),p()})})}return w.addEventListener("input",()=>{g=w.value,c(),p()}),l.querySelectorAll("[data-cat]").forEach(e=>{e.addEventListener("click",()=>{o=e.dataset.cat,l.querySelectorAll("[data-cat]").forEach(t=>t.classList.toggle("active",t===e)),c(),p()})}),l.querySelectorAll("[data-lang]").forEach(e=>{e.addEventListener("click",()=>{n=e.dataset.lang,l.querySelectorAll("[data-lang]").forEach(t=>{t.classList.toggle("active",t===e),t.setAttribute("aria-selected",String(t===e))}),c(),p()})}),c(),p(),()=>{}}export{C as renderTemplates};
