#include <bits/stdc++.h>
using namespace std;

// ===================== FAST IO =====================
#define FAST_IO ios::sync_with_stdio(false); cin.tie(nullptr);

// ===================== DEFINES =====================
#define int long long
#define ll long long
#define ull unsigned long long
#define ld long double

#define pb push_back
#define eb emplace_back
#define ff first
#define ss second

#define all(x) (x).begin(), (x).end()
#define rall(x) (x).rbegin(), (x).rend()
#define sz(x) ((int)(x).size())

#define endl '\n'

// ===================== CONSTANTS =====================
const int INF = 1e18;
const int MOD = 1e9 + 7;
const int MOD2 = 998244353;
const int N = 2e5 + 5;

// ===================== TYPEDEFS =====================
using pii = pair<int,int>;
using pll = pair<ll,ll>;

using vi = vector<int>;
using vll = vector<ll>;
using vb = vector<bool>;
using vc = vector<char>;
using vs = vector<string>;

using vpi = vector<pii>;
using vpl = vector<pll>;

using vvi = vector<vector<int>>;
using vvll = vector<vector<ll>>;

// ===================== DIRECTIONS =====================

// Up Right Down Left
const int dr4[] = {-1,0,1,0};
const int dc4[] = {0,1,0,-1};

// 8 Directions
const int dr8[] = {-1,-1,-1,0,0,1,1,1};
const int dc8[] = {-1,0,1,-1,1,-1,0,1};

// Knight Moves
const int knr[] = {-2,-2,-1,-1,1,1,2,2};
const int knc[] = {-1,1,-2,2,-2,2,-1,1};

// ===================== DEBUG =====================
#ifdef LOCAL
#define debug(x) cerr << #x << " = " << x << endl;
#define debug2(x,y) cerr << #x << " = " << x << " | " << #y << " = " << y << endl;
#else
#define debug(x)
#define debug2(x,y)
#endif

// ===================== BINARY POWER =====================
int binpow(int a, int b){
    int res = 1;
    while(b){
        if(b & 1) res = (res * a) % MOD;
        a = (a * a) % MOD;
        b >>= 1;
    }
    return res;
}

// ===================== GCD & LCM =====================
int gcd(int a,int b){
    while(b){
        a%=b;
        swap(a,b);
    }
    return a;
}

int lcm(int a,int b){
    return a/gcd(a,b)*b;
}

// ===================== SOLVE =====================

int helper(int i,int wt,vi &p,vi & pages){
    
}
void solve()
{
int n,x;
cin>>n>>x;
vi p(n); 
vi pages(n);
for(int i=0;i<n;i++)cin>>p[i];
for(int i=0;i<n;i++)cin>>pages[i];




}

// ===================== MAIN =====================
signed main()
{
    FAST_IO

    int t = 1;
    // cin >> t;

    while(t--)
    {
        solve();
    }

    return 0;
}