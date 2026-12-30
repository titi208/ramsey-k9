# Why the count is correct

**From a step graphon to c_9.** For a step graphon W with equal blocks, put n points independently and uniformly in the blocks and colour
each pair red with the density of its two blocks. The expected share of monochromatic 9-sets is t(K_9,W) + t(K_9,1-W), where repeated
blocks are allowed. So some colouring does at least as well, for every n, and c_9 <= t(K_9,W) + t(K_9,1-W).

**Summing over u.** W depends only on differences, so one label may be fixed at (0,z_0). For fixed z-parts z_0,...,z_8 every condition
"f = 0" or "f = 1" on a pair is one linear equation over F_2 in u_1,...,u_8. A set of such equations of rank k holds for a share 2^-k of
all u if it is consistent, and for none otherwise.

**Weights.** Let D = {16,17}. For dz not in D the red weight is [f=0] and the blue weight is [f=1]. For dz in D the red weight is
r[f=0], and the blue weight is (1-r)[f=0] + [f=1] = (1-r) + r[f=1]. Expanding the blue product gives terms (1-r)^i r^j times a share 2^-k.
The table stores, for each colour and each (k,i,j), the weighted number of z-lists as an exact integer.

**Symmetry.** Let S = {z < 32}; write z = (zh, zl) with zh the two high bits and zl the five low bits, so S is zh = 0.
Then pi(S) = S, and outside S we have pi(z) = z + e_0 and h(z) = z_0 (lowest bit), where e_0 is the vector 1, an element of S.

*Claim.* For A in GL(2,2) and L linear from F_2^2 to F_2^5, let M z = (A zh, zl + L zh). There is a linear bijection
(u,z) -> (u', M z) which preserves f.

*Proof.* M is linear, invertible, and fixes S pointwise. Let mu(zh) be the lowest bit of L zh, a linear form, written mu(zh) = m . zh.
Let w be the vector whose high bits are A^{-T} m and whose low bits are 0, so that w . (M z) = m . zh = mu(zh).
Put B z = mu(zh) w and u' = M^{-T} u + B z. This is a linear bijection.

* If z is in S, then M z = z and B z = 0. Since pi(z) is in S, M^{-1} pi(z) = pi(z). So f(u',z) = u . pi(z) + h(z) = f(u,z).
* If z is not in S, then M z is not in S, and M^{-1} e_0 = e_0. So
  f(u', M z) = (M^{-T} u + B z) . (M z + e_0) + (M z)_0 = u . (z + e_0) + mu(zh) w . (M z + e_0) + z_0 + mu(zh).
  Here w . e_0 = 0 and w . (M z) = mu(zh), so the second term is mu(zh)^2 = mu(zh), which cancels the last one. The result is f(u,z). QED

The map also keeps dz whenever dz is in S, so it keeps the classes with dz in D. Together with translations it gives all maps
zh -> A zh + a, zl -> zl + L zh + b on lists of z-parts.

**What is enumerated.** A 9-list is sorted by how many of its points have each value of zh (an occupancy vector on F_2^2, sum 9).
One vector per orbit of the affine group on F_2^2 is kept, with weight (orbit size) * 9!/(product of factorials). Choose an affine basis among the
occupied values of zh. By L and b, one point over each basis value can be given zl = 0, and each such normalised list stands for equally many lists.
Points over the same value of zh whose zl is still free are interchangeable, so only non-decreasing lists are visited, with their multiplicity.
With 1+q basis points there are 8-q free low parts; multiplying each count by 32^q gives the common denominator 4^9 * 32^8 used in `value.py`.
