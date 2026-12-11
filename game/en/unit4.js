if (I18n.en) registerUnit(4, String.raw`#0
N $X$ takes the value 0 with probability $1/4$ and the value 4 with probability $3/4$. Find $E(X)$.¦3¦Weight each value by its probability to get $0/4+4(3/4)=3$.
If $E(X)=2$, what is $E(3X-4)$?¦$2$¦$6$¦$-6$¦$10$¦Linearity of expectation gives $3\cdot 2-4=2$.
N If $D(X)=2$, find $D(3X-4)$.¦18¦Adding a constant leaves variance unchanged. Multiplying the variable by 3 multiplies the variance by $3^2$.
Given $E(X)=3$ and $E(X^2)=13$, what is $D(X)$?¦$4$¦$10$¦$13$¦$9$¦Subtract the squared mean from the second raw moment to get $13-3^2=4$.
$X,Y$ are independent, with variances 3 and 5 respectively. What is $D(X-Y)$?¦$8$¦$2$¦$-2$¦$15$¦The covariance is zero. The negative coefficient becomes positive when squared, so the variances add.
M2 Suppose $X,Y$ have finite second moments. Which statements must hold?¦$\operatorname{Cov}(X,Y)=\operatorname{Cov}(Y,X)$¦$\operatorname{Cov}(X,X)=D(X)$¦$\operatorname{Cov}(X,Y)=E(XY)$¦$\operatorname{Cov}(X,Y)\ge0$¦Covariance is symmetric, and a variable's covariance with itself is its variance. In general, subtract $E(X)E(Y)$ from the expected product. The result can be negative.
N Given $E(XY)=9$, $E(X)=2$ and $E(Y)=3$, find $\operatorname{Cov}(X,Y)$.¦3¦Use $E(XY)-E(X)E(Y)=9-6$.
N $X$ counts the successes in 8 independent trials, each with success probability $1/4$. Find $D(X)$.¦1.5¦Add the independent Bernoulli variances to get $8(1/4)(3/4)=3/2$.
If $D(X)=4$ and $Y=5-X$, what is the correlation between $X,Y$?¦$-1$¦$0$¦$1$¦$-4$¦The covariance is $-D(X)=-4$, and the product of the standard deviations is 4.
#1
N Given $D(X)=2$, $D(Y)=3$ and $\operatorname{Cov}(X,Y)=1$, find $D(2X-Y)$.¦7¦Expanding gives $4D(X)+D(Y)-4\operatorname{Cov}(X,Y)=8+3-4$.
$X,Y$ have finite second moments, with $D(X)=5,D(Y)=2$. What is $\operatorname{Cov}(X+Y,X-Y)$?¦$3$¦$7$¦$-3$¦We also need to know $\operatorname{Cov}(X,Y)$¦Expand using bilinearity. The cross terms cancel by symmetry, leaving $D(X)-D(Y)$.
N $X_1,X_2,X_3$ are independent and identically distributed, each with variance 2. Let $S=X_1+X_2,T=X_2+X_3$. Find $\operatorname{Cov}(S,T)$.¦2¦Different observations have zero covariance. Only the shared term $X_2$ contributes its variance of 2.
Suppose $P(A)=1/4$, $E(X\mid A)=8$ and $E(X\mid A^c)=4$. If $X$ has a finite first moment, what is $E(X)$?¦$5$¦$6$¦$4$¦$7$¦Use the law of total expectation. Weight the two conditional means by their group probabilities.
N Let $B$ be equally likely to be 0 or 1. Given $B=0$, the variable $X$ equals 1. Given $B=1$, the variable $X$ equals 5. Find $D(X)$.¦4¦The conditional variance is zero. The conditional mean is equally likely to be 1 or 5, giving variance $[(1-3)^2+(5-3)^2]/2$.
The standard deviations of $X,Y$ are 2 and 3 respectively. Given that $\operatorname{Cov}(X,Y)$ is negative, which value is possible?¦$-6$¦$-7$¦$-12$¦$-18$¦By Cauchy-Schwarz, the absolute covariance is at most 6. A decreasing linear relationship can attain the bound, for example $Y=-3X/2$.
Let $X$ take the values $-1,0,1$ with equal probabilities, and let $Y=X^2$. Which statement is correct?¦$X,Y$ are uncorrelated but dependent¦$X,Y$ are independent and uncorrelated¦$X,Y$ have perfect positive correlation¦$X,Y$ have perfect negative correlation¦We have $E(X)=E(X^3)=0$, giving zero covariance. Yet when $X=0$, the value of $Y$ must be zero.
N Let $X,Y$ be independent, with means 2 and 3 and variances 1 and 4 respectively. Find $D(XY)$.¦29¦Independence gives $E(X^2Y^2)=(1+2^2)(4+3^2)=65$. Subtract $(2\cdot3)^2=36$.
Suppose $X_1,X_2,X_3,X_4$ are independent and identically distributed with variance 8. What is the covariance between the sample mean $\bar X=(X_1+X_2+X_3+X_4)/4$ and $X_1$?¦$2$¦$8$¦$0$¦$4$¦Only $X_1$ contributes. Multiply its coefficient $1/4$ by its variance 8 to get 2.
#2
N $X_1,X_2,X_3,X_4$ are independent and identically distributed with variance 3. Let $A=2X_1-X_2+X_3,B=X_1+X_2+4X_4$. Find $\operatorname{Cov}(A,B)$.¦3¦Only matching indices contribute, giving $[2\cdot1+(-1)\cdot1]\cdot3=3$.
$B$ equals 1 with probability $1/3$ and otherwise equals 0. Given $E(X\mid B)=2+3B,D(X\mid B)=1+B$, what is $D(X)$?¦$10/3$¦$4/3$¦$2$¦$13/3$¦The expected conditional variance is $1+1/3=4/3$, and the variance of the conditional mean is $9(1/3)(2/3)=2$. Add the two.
Suppose $E(Y\mid X)=X^2$, and $X$ takes the values $-1,0,1$ with equal probabilities. If $Y$ has a finite second moment, which statement must hold?¦$\operatorname{Cov}(X,Y)=0$ and $X,Y$ are dependent¦$\operatorname{Cov}(X,Y)=2/3$¦$X,Y$ are independent¦$E(Y\mid X)=E(Y)$ almost surely¦We have $E(XY)=E[XE(Y\mid X)]=E(X^3)=0$. The conditional mean changes with $X$, which rules out independence.
Independent variables $X,Y$ both have unknown mean $\theta$, with variances 1 and 4 respectively. Among linear unbiased estimators $aX+(1-a)Y$, which $a$ minimizes the variance?¦$4/5$¦$1/5$¦$1/2$¦$2/3$¦Minimize $a^2+4(1-a)^2$. Setting its derivative to zero gives $10a=8$. The weights are inversely proportional to the variances.
Suppose $D(X)=9,D(Y)=4$ and $\operatorname{Cov}(X,Y)=c$. With these variances, what is the smallest possible value of $D(X-2Y)$?¦$1$¦$0$¦$7$¦$25$¦The variance is $25-4c$. Cauchy-Schwarz gives $c\le6$. Taking $Y=(2/3)X$ attains $c=6$.
Independent variables $X,Y$ each have mean 0 and variance 1. Let $U=X+Y,V=X-Y$. Which claim must hold?¦$U,V$ are uncorrelated. There is too little information to decide independence¦$U,V$ must be independent¦$U,V$ must be dependent¦$\operatorname{Cov}(U,V)=2$¦Their covariance is the difference of the variances, or 0. Independent standard normal inputs give independent outputs. For equally likely $\pm1$ inputs, $U=2$ forces $V=0$.
N Independent variables $X,Y$ both have mean 1, with variances 2 and 3 respectively. Find $\operatorname{Cov}(XY,X+Y)$.¦5¦We have $E[X^2Y]=3$ and $E[XY^2]=4$, while $E(XY)E(X+Y)=1\cdot2$. The covariance is $3+4-2$.
Let $N$ be a nonnegative integer-valued variable with $E(N)=3,D(N)=2$. The entire sequence $(X_1,X_2,\ldots)$ is independent of $N$. The $X_i$ are independent and identically distributed with $E(X_i)=2,D(X_i)=5$. Let $S=\sum_{i=1}^N X_i$, taking an empty sum as zero. What is $D(S)$?¦$23$¦$15$¦$17$¦$53$¦Given $N$, the conditional mean is $2N$ and the conditional variance is $5N$. The law of total variance gives $5\cdot3+4\cdot2=23$.
Suppose $X,Y$ have finite second moments, with $D(X)=4,D(Y)=9,\operatorname{Cov}(X,Y)=3$. Among all real $a$, which choice minimizes $D(Y-aX)$? Give that $a$ and the minimum variance.¦$a=3/4$ and minimum variance $27/4$¦$a=1/3$ and minimum variance $8$¦$a=3/2$ and minimum variance $0$¦$a=4/3$ and minimum variance $9$¦Complete the square to get $D(Y-aX)=9+4a^2-6a=4(a-3/4)^2+27/4$.
#case0
Combining Practice Scores¦Two practice scores are $X,Y$, with $E(X)=70,E(Y)=80,D(X)=16,D(Y)=36,\operatorname{Cov}(X,Y)=6$. The teacher uses $S=(X+Y)/2$ for the overall score.
N Step 1. Find $E(S)$.¦75¦Linearity of expectation gives $(70+80)/2$.
Step 2. In the expansion of $D(X+Y)$, how much does the cross term contribute?¦$12$¦$6$¦$-12$¦$0$¦The cross term is $2\operatorname{Cov}(X,Y)=12$.
N Step 3. Find $D(S)$.¦16¦We have $D(X+Y)=16+36+12=64$. Halving the total score multiplies the variance by $1/4$.
#case1
Two Overlapping Drafts¦$X_1,X_2,X_3$ are independent and identically distributed with mean $m$ and variance 4. Let $U=X_1+2X_2,V=X_2-X_3$.
N Step 1. Find $D(U)$.¦20¦Independence makes the cross term zero, giving $D(U)=4+2^2\cdot4=20$.
N Step 2. Find $\operatorname{Cov}(U,V)$.¦8¦Only the shared term $X_2$ contributes. Multiply the product of its coefficients, 2, by its variance 4.
N Step 3. Find $D(U-V)$.¦12¦Use $20+(4+4)-2\cdot8=12$, or simplify to $U-V=X_1+X_2+X_3$ and add the three variances.
#case2
Two Measurements on the Riverbank¦An instrument has probability $1/4$ of entering mode $B=1$. Otherwise it enters mode $B=0$. Given $B=0$, its reading $X$ has mean 2 and variance 1. Given $B=1$, it has mean 6 and variance 5.
N Step 1. Find $E[D(X\mid B)]$.¦2¦Weight the two variances to get $(3/4)1+(1/4)5=2$.
N Step 2. Find $D(E[X\mid B])$.¦3¦The conditional mean is $2+4B$. Its variance is $16(1/4)(3/4)=3$.
Step 3. Subtract the mean for the current mode to get the residual $R=X-E(X\mid B)$. What are $D(R)$ and $D(X)$ respectively?¦$D(R)=2,D(X)=5$¦$D(R)=3,D(X)=5$¦$D(R)=2,D(X)=3$¦$D(R)=0,D(X)=2$¦Given the mode, the residual has mean zero and the same conditional variance as the reading. Total variance gives $D(R)=2+0$ and $D(X)=2+3$.`);
