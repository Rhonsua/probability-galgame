if (I18n.en) {
  const math = String.raw;
  function workshop(title, stem, tasks, worked, checkpoints, ask, answer) {
    return { title, stem, tasks, worked, checkpoints, verify: { ask, answer } };
  }

  window.Workshops = [
    [
      workshop(
        "Redraw the Sample Space After a Draw",
        "A box holds 3 white tickets and 2 blue tickets, all with different numbers. Draw two in order, uniformly and without replacement. A means the first ticket is white, and B means the second is white.",
        ["Describe the equally likely outcomes, count them, and find the probability that A and B both occur.", "Find the probability that the second ticket is white. Then find it given that the first is white.", "Decide whether A and B are independent and explain your answer."],
        [
          math`Use ordered pairs of different ticket numbers. There are $5\cdot4=20$ pairs. Of these, $3\cdot2=6$ have two white tickets, so $P(A\cap B)=6/20=3/10$.`,
          math`Any white ticket can be second, with any of the other 4 tickets first. Thus $P(B)=3\cdot4/20=3/5$. Given a white first ticket, 2 of the remaining 4 are white, so $P(B\mid A)=2/4=1/2$.`,
          math`Since $P(B\mid A)=1/2$ differs from $P(B)=3/5$, the events are dependent. Removing a white ticket changes the color mix for the second draw.`
        ],
        ["Write the sample space as ordered ticket-number pairs and give the total of 20.", "Use 4 as the denominator after the first ticket is removed.", "Compare the conditional and marginal probabilities to justify your decision."],
        "Given that the first ticket is blue, what is the probability that the second is white?", "3/4"
      ),
      workshop(
        "Which Machine Printed the Faulty Ticket?",
        "Machines A and B print 60% and 40% of today's tickets. Their misprint rates are 2% and 5% respectively. Pick one ticket uniformly from all tickets.",
        ["Treat the two machines as branches. Write the joint probability of a misprint from each branch.", "Find the overall misprint probability. Given a misprint, find the posterior probability it came from B.", "Given a correctly printed ticket, find the posterior probability it came from B. Compare it with B's original share."],
        [
          math`Machine A contributes $0.6(0.02)=0.012$ and machine B contributes $0.4(0.05)=0.020$. The two branches cover all tickets and do not overlap.`,
          math`The total misprint rate is $0.012+0.020=0.032$. Given a misprint, the probability it came from B is $0.020/0.032=5/8$.`,
          math`The joint probability of a good ticket from B is $0.4(0.95)=0.38$. The overall good-ticket probability is $1-0.032=0.968$, giving B a posterior probability of $0.38/0.968=95/242$. This is slightly below its original share $2/5$ because B has a lower good-ticket rate.`
        ],
        ["Multiply each machine's share by its conditional misprint rate before adding.", "Use the overall misprint rate as the posterior denominator.", "For a good ticket, calculate both the numerator and denominator again."],
        "Write machine A's contribution to the misprint probability as a decimal.", "0.012"
      ),
      workshop(
        "Starting Again After Two Misses",
        "A and B take turns shooting baskets, with A first. The first basket ends the game. The chances of scoring are 1/3 for A and 1/2 for B. All shots are independent. A round consists of A's shot and, if A misses, B's shot.",
        ["Find the probabilities of three first-round results. A wins, B wins, or both miss.", "Let p be the probability that A eventually wins. Set up and solve a recursion for p.", "Given that the game ends in exactly the third round, find the conditional probability that A wins."],
        [
          math`A wins with probability $1/3$. For B to win, A must miss and B must score, giving $(2/3)(1/2)=1/3$. Both miss with probability $(2/3)(1/2)=1/3$.`,
          math`After two misses A shoots first again. Future shots are independent, so A still wins with probability $p$. Thus $p=1/3+p/3$, giving $p=1/2$.`,
          math`The first two rounds both end without a winner with probability $(1/3)^2$. The joint probability of A winning in round three is $(1/3)^2(1/3)$. The probability the game ends in round three is $(1/3)^2(2/3)$. Their ratio is $1/2$.`
        ],
        ["For a first-round win by B, first multiply by the probability that A misses.", "Include the term that returns the game to the same state after two misses.", "Given an ending in round three, count either possible winner in the denominator."],
        "What is the probability that neither player has won after two rounds?", "1/9"
      )
    ],
    [
      workshop(
        "Read a Distribution Function from a Table",
        math`The random variable $X$ takes only the values $0,1,3$, with respective probabilities $0.2,0.5,0.3$.`,
        [math`Write the complete piecewise distribution function $F_X(x)$.`, math`Find $P(1\le X<3)$ and $P(1<X\le3)$.`, math`Let $Y=2X-1$. Write the probability mass function of $Y$.`],
        [
          math`Add the masses below $x$, including the mass at $x$. This gives $F_X(x)=\begin{cases}0,&x<0\\0.2,&0\le x<1\\0.7,&1\le x<3\\1,&x\ge3.\end{cases}$.`,
          math`The first interval includes 1 and excludes 3, giving probability $0.5$. The second excludes 1 and includes 3, giving probability $0.3$.`,
          math`The original three values map to $-1,1,5$. They are distinct, so their respective probabilities remain $0.2,0.5,0.3$.`
        ],
        ["At each of the three jump points, use the value of the flat section on its right.", "Circle the possible values contained in each interval.", "Check that the probabilities of the transformed values sum to 1."],
        math`What is $P(Y>0)$?`, "0.8"
      ),
      workshop(
        "Check the Density, Then Square the Variable",
        math`For $X$ in the range $-1<x<2$, the density is $f(x)=k(x+1)$. It is 0 elsewhere. Let $Y=X^2$.`,
        [math`Find $k$ and write $F_X(x)$ on the original support.`, math`Find $P(Y\le1/4)$.`, math`Find $P(Y>1)$ and explain why only one side of the original support contributes.`],
        [
          math`Require $\int_{-1}^{2}k(x+1)\,dx=(9/2)k=1$, giving $k=2/9$. Thus for $-1<x<2$ we have $F_X(x)=(x+1)^2/9$. To the left of the support the distribution function is 0, and to the right it is 1.`,
          math`The event $Y\le1/4$ is equivalent to $-1/2\le X\le1/2$. A continuous distribution assigns no mass to the endpoints, so its probability is $F_X(1/2)-F_X(-1/2)=(9/4-1/4)/9=2/9$.`,
          math`The event $Y>1$ requires $X<-1$ or $X>1$. The left interval is outside the support, leaving only $1-F_X(1)=1-4/9=5/9$.`
        ],
        ["Normalize the density by integrating from -1 to 2. The density is zero outside the support.", "Write both roots of the squared inequality.", "Intersect each part of the original event with the support."],
        math`What is $F_X(0)$?`, "1/9"
      ),
      workshop(
        "Mixing Zero Wait with a Continuous Wait",
        math`A customer gets immediate service with probability $1/4$, with waiting time $X=0$. Otherwise $X$ is uniform on $(0,4)$. Let $Y=\min(X,2)$ be the waiting time recorded up to the 2-minute mark.`,
        [math`Write the complete distribution function $F_X$.`, math`Find the point masses of $Y$ at 0 and 2, then write the complete $F_Y$.`, math`Given $Y>0$, find $P(Y<1\mid Y>0)$.`],
        [
          math`For $x<0$ the cumulative probability is 0. For $0\le x<4$ the point mass and continuous branch contribute $1/4+(3/4)(x/4)$. For $x\ge4$ the cumulative probability is 1.`,
          math`We have $P(Y=0)=1/4$. All values with $X\ge2$ map to 2, giving mass $(3/4)(2/4)=3/8$. For $y<0$ we have $F_Y(y)=0$, for $0\le y<2$ we have $F_Y(y)=1/4+3y/16$, and for $y\ge2$ we have $F_Y(y)=1$.`,
          math`The required probability is $P(0<Y<1)/P(Y>0)$. Only the first minute of the uniform branch contributes to the numerator, giving $3/16$. The denominator is $3/4$, so the result is $1/4$.`
        ],
        ["Show the first jump of the distribution function at 0.", "Group all original values that reach the cap into the point mass at 2.", "Exclude the point mass at 0 from the conditional numerator."],
        math`What is $P(Y=2\mid Y>0)$?`, "1/2"
      )
    ],
    [
      workshop(
        "Read the Joint Table in Eighths",
        math`The pair $(X,Y)$ can take only the values $(0,0),(0,1),(1,0),(1,1)$, with respective joint probabilities $1/8,2/8,3/8,2/8$.`,
        ["Calculate the marginal probability mass functions of X and Y.", math`Find $P(Y=1\mid X=1)$.`, "Use one specific cell of the joint table to test whether X and Y are independent."],
        [
          math`Summing over each row gives $P(X=0)=3/8$ and $P(X=1)=5/8$. Grouping by Y gives $P(Y=0)=1/2$ and $P(Y=1)=1/2$.`,
          math`Given $X=1$, only the last two cells remain. The required probability is $(2/8)/(5/8)=2/5$.`,
          math`The joint probability is $P(X=1,Y=1)=2/8$, while $P(X=1)P(Y=1)=(5/8)(1/2)=5/16$. These values differ, so X and Y are dependent.`
        ],
        ["For each marginal, add the cells that have the same value of that coordinate.", "Use the marginal probability of X = 1 as the conditional denominator.", "For the same cell, give the actual joint probability and the product independence would require."],
        math`What is $P(X=0\mid Y=1)$?`, "1/2"
      ),
      workshop(
        "Vertical Slices of a Uniform Triangle",
        math`The pair $(X,Y)$ is uniform on $0<y<x<2$.`,
        ["Find the constant joint density and both marginal densities. State each support.", math`Use the conditional density to find $P(Y<1/2\mid X=1)$.`, math`Find $P(X+Y\le1)$. Show the region with a diagram or a piecewise integral.`],
        [
          math`The region has area 2, so the density is $1/2$. For fixed $0<x<2$, integrate $y$ from 0 to $x$ to get $f_X(x)=x/2$. For fixed $0<y<2$, integrate $x$ from $y$ to 2 to get $f_Y(y)=(2-y)/2$. Each density is zero outside its support.`,
          math`The conditional density is $f_{Y\mid X=1}(y)=(1/2)/(1/2)=1$ on $0<y<1$. Integrating up to $1/2$ gives $1/2$.`,
          math`The upper limit is $\min(x,1-x)$ as $x$ runs from 0 to 1. The lines meet at $x=1/2$. The probability is $\frac12(\int_0^{1/2}x\,dx+\int_{1/2}^1(1-x)\,dx)=1/8$.`
        ],
        ["Use the correct variable and limits of integration for each marginal.", "When X is given, divide by its marginal density.", "Draw the two upper bounds meeting at x = 1/2."],
        math`What is $P(X\le1)$?`, "1/4"
      ),
      workshop(
        "A Piecewise Distribution Function on a Weighted Triangle",
        math`The pair $(X,Y)$ has density on $0<y<x<1$ given by $cx$, and zero density elsewhere. Let $S=X+Y$.`,
        [math`Find $c$ and the marginal density of $X$.`, math`For $0<s\le1$, write $P(S\le s)$ as the sum of two double integrals and evaluate it.`, math`For $1<s<2$, find the new limits of integration. Combine the results to give $F_S(s)$ on the whole real line.`],
        [
          math`First integrate over $y$. Then $\int_0^1\int_0^x cx\,dy\,dx=c/3=1$, so $c=3$. For fixed $0<x<1$ we get $f_X(x)=3x^2$, and the marginal density is zero elsewhere.`,
          math`The upper bound is $\min(x,s-x)$ and the lines meet at $s/2$. Here $x$ cannot exceed $s$. This gives $F_S(s)=\int_0^{s/2}\int_0^x3x\,dy\,dx+\int_{s/2}^{s}\int_0^{s-x}3x\,dy\,dx$. The two terms are $s^3/8$ and $s^3/4$, giving a total of $3s^3/8$.`,
          math`For $1<s<2$, the first term is still $\int_0^{s/2}\int_0^x3x\,dy\,dx$. The second becomes $\int_{s/2}^{1}\int_0^{s-x}3x\,dy\,dx$. Their sum is $3s/2-1-s^3/8$. The full CDF is 0 for $s\le0$. For $0<s\le1$ it equals $3s^3/8$. For $1<s<2$ it equals $3s/2-1-s^3/8$, and for $s\ge2$ it is 1. At the two joining points the formulas agree, giving $3/8$ and 1 respectively.`
        ],
        ["Integrate along the vertical axis first for normalization and for the marginal. Keep the factor x from the density.", "Give the internal crossing point s/2. The two inner upper bounds are x and s − x.", "Compare the right endpoint of integration for s ≤ 1 and s > 1, then check continuity where the pieces meet."],
        math`What is $F_S(3/2)$?`, "53/64"
      )
    ],
    [
      workshop(
        "Square First, Then Weight",
        math`The variable $X$ takes values $-1,0,3$ with respective probabilities $1/4,1/2,1/4$. Let $Y=2X+3$.`,
        [math`Find $E(X)$ and $E(X^2)$.`, math`Find $D(X)$.`, math`Use the linear transformation rules to find $E(Y)$ and $D(Y)$.`],
        [
          math`The mean is $E(X)=(-1)(1/4)+0(1/2)+3(1/4)=1/2$. The second raw moment is $E(X^2)=1(1/4)+0(1/2)+9(1/4)=5/2$.`,
          math`The variance is $D(X)=E(X^2)-[E(X)]^2=5/2-1/4=9/4$.`,
          math`The transformed mean is $E(Y)=2E(X)+3=4$. Adding a constant leaves variance unchanged. Multiply by the squared coefficient to get $D(Y)=2^2(9/4)=9$.`
        ],
        ["Write separate probability-weighted sums for the mean and the second raw moment.", "Subtract the square of the mean from the second raw moment.", "Square the coefficient 2 when computing the variance of Y."],
        math`What is $E(Y^2)$?`, "25"
      ),
      workshop(
        "Covariance from Shared Terms",
        math`The variables $U,V$ are independent, with $E(U)=E(V)=0$, $D(U)=4$ and $D(V)=1$. Let $X=U+V$ and $Y=U-2V$.`,
        [math`Find $D(X)$, $D(Y)$ and $\operatorname{Cov}(X,Y)$.`, "Find the correlation coefficient and explain its sign.", math`Find $D(X-Y)$ and check it in two different ways.`],
        [
          math`Independence gives $\operatorname{Cov}(U,V)=0$. The variances are $4+1=5$ and $4+4=8$. After expanding the covariance, only the terms pairing $U$ with itself and $V$ with itself remain. The result is $4-2=2$.`,
          math`The correlation coefficient is $2/(\sqrt5\sqrt8)=1/\sqrt{10}$. The positive contribution of 4 from $U$ exceeds the magnitude 2 of the negative contribution from $V$, so the sign is positive.`,
          math`Canceling $U$ directly gives $X-Y=3V$ and variance 9. The covariance formula gives the same result, $D(X)+D(Y)-2\operatorname{Cov}(X,Y)=5+8-4=9$.`
        ],
        ["Write the contribution of each shared term to the covariance.", "Use the standard deviations in the denominator of the correlation coefficient.", "Check that direct expansion and the covariance formula both give 9."],
        math`What is $D(X+Y)$?`, "17"
      ),
      workshop(
        "How a Shared Batch Shift Affects the Sum",
        math`Readings from four prints satisfy $X_i=10+B+\varepsilon_i$ for $i=1,\ldots,4$. The common shift $B$ and the four errors $\varepsilon_1,\ldots,\varepsilon_4$ are mutually independent. All five have mean 0, with $D(B)=1$ and each $D(\varepsilon_i)=4$. Let $S=\sum_{i=1}^4X_i$ and $\bar X=S/4$.`,
        [math`Find $\operatorname{Cov}(X_1,X_2)$. Explain why adding the reading variances as if they were independent would give the wrong result.`, math`Find $E(S)$, $D(S)$ and $D(\bar X)$.`, math`Use Chebyshev's inequality to bound $P(|\bar X-10|\ge2)$. Then find $D(X_1-X_2)$ and explain what taking the difference cancels.`],
        [
          math`After centering, $X_1,X_2$ share $B$. Independence makes the other cross terms zero, so $\operatorname{Cov}(X_1,X_2)=D(B)=1$. The readings are dependent, and their covariance terms must be included.`,
          math`We have $S=40+4B+\sum_i\varepsilon_i$, so $E(S)=40$ and $D(S)=4^2+4\cdot4=32$, giving $D(\bar X)=32/16=2$.`,
          math`Chebyshev's inequality gives $P(|\bar X-10|\ge2)\le D(\bar X)/2^2=1/2$. When two readings from the same batch are subtracted, $B$ cancels. Thus $X_1-X_2=\varepsilon_1-\varepsilon_2$ and the variance is $4+4=8$.`
        ],
        ["Identify the shared random variable and state the nonzero covariance.", "Write the coefficient of the shared shift in the sum as 4 before squaring it.", "Divide the variance of the mean by the squared deviation threshold. Cross out the shared shift when taking the difference."],
        math`What is $\operatorname{Cov}(\bar X,B)$?`, "1"
      )
    ],
    [
      workshop(
        "Estimate the On-Time Rate",
        "Observe the same service window each morning. Assume the daily on-time indicators are independent and identically distributed, with an on-time probability of 0.8. Let F be the proportion of on-time days out of 100 days.",
        ["Define each day's indicator and explain why the proportion is a sample mean.", "Find the expectation and variance of the proportion.", "Use Chebyshev's inequality to bound the probability that the proportion differs from 0.8 by at least 0.1. Explain what happens as the sample grows."],
        [
          math`Let $I_i$ indicate an on-time result on day $i$. An on-time day contributes 1 and any other day contributes 0, so $F=(I_1+\cdots+I_{100})/100$.`,
          math`Each indicator has expectation $0.8$ and variance $0.8(0.2)=0.16$. Independence makes variances add, giving $E(F)=0.8$ and $D(F)=0.16/100=0.0016$.`,
          math`Chebyshev's inequality gives $P(|F-0.8|\ge0.1)\le0.0016/(0.1)^2=0.16$. For $n$ days, the bound for any fixed positive deviation decreases in proportion to $1/n$. The proportion converges in probability to 0.8, as in Bernoulli's law of large numbers.`
        ],
        ["Define the binary indicator and write the proportion as its sample average.", "Divide the single-day variance by 100 to get the variance of the mean.", "Square 0.1 in the denominator of the bound and identify the convergence as convergence in probability."],
        math`Extend the observation period to 200 days. Let $F_{200}$ be the new on-time proportion. What upper bound does Chebyshev's inequality give for $P(|F_{200}-0.8|\ge0.1)$?`, "0.08"
      ),
      workshop(
        "Put the Count on the Standard Normal Scale",
        math`In a print run the error indicators are independent and identically distributed. Each item has misprint probability $0.4$. Inspect 100 items and call the number of misprints $T$. Use $\Phi(1.94)\approx0.9738$ for the standard normal distribution function.`,
        [math`Give the exact distribution of $T$ and find its mean and variance.`, math`Use a normal approximation with continuity correction to find $P(T\ge50)$.`, "Suppose you use the sample misprint proportion instead of the count. Give its standard error and explain why the corrected event has the same standardized boundary."],
        [
          math`The distribution is $T\sim\operatorname{Bin}(100,0.4)$, with mean $100(0.4)=40$ and variance $100(0.4)(0.6)=24$.`,
          math`For $T\ge50$ the continuous boundary is $49.5$. Standardizing gives $(49.5-40)/\sqrt{24}\approx1.94$, so the approximate upper-tail probability is $1-\Phi(1.94)=0.0262$.`,
          math`The sample misprint proportion is $T/100$, with standard error $\sqrt{24}/100$. The continuous boundary becomes $0.495$. Subtract the mean $0.4$ and divide by the standard error. Both numerator and denominator have been divided by 100, leaving the standardized value unchanged.`
        ],
        ["State the binomial parameters and distinguish variance from standard deviation.", "Use 49.5 as the lower boundary, then take the upper tail.", "Scale the center, boundary and standard deviation together when converting the count to a proportion."],
        "If the event is now T at least 51, what is the lower boundary for the count after continuity correction?", "50.5"
      ),
      workshop(
        "Compare and Pool Two Machine Variances",
        math`Two ticket machines give independent samples of normal readings. Within each sample, observations are independent and identically distributed. Machines A and B give 9 and 13 readings, with observed unbiased sample variances 6 and 10 respectively. The population means are unknown. Assume a common population variance $\sigma^2$.`,
        ["Construct two independent chi-square statistics. Give their distributions and degrees of freedom.", "Use these statistics to construct an F pivot for the variance ratio of A to B. Give its observed value and distribution.", "Under the common-variance assumption, derive the pooled variance and find its observed value."],
        [
          math`For normal samples, dividing the within-sample sum of squared deviations by the population variance gives a chi-square variable. We obtain $Q_1=8S_1^2/\sigma^2\sim\chi^2_8$ and $Q_2=12S_2^2/\sigma^2\sim\chi^2_{12}$. The statistics are independent because the samples are independent.`,
          math`Divide each statistic by its degrees of freedom and take the ratio, $(Q_1/8)/(Q_2/12)=S_1^2/S_2^2\sim F(8,12)$. Its observed value is $6/10=3/5$.`,
          math`Independent chi-square variables add, so $Q_1+Q_2\sim\chi^2_{20}$. Add the within-group sums of squared deviations and divide by the total degrees of freedom to get $S_p^2=(8S_1^2+12S_2^2)/20$. Its observed value is $(48+120)/20=42/5$.`
        ],
        ["Each group has one fewer degree of freedom than its sample size. State what makes the statistics independent.", "Use A's degrees of freedom in the numerator of the F statistic and B's in the denominator.", "Weight the sample variances by 8 and 12 degrees of freedom."],
        "What is the sum of the two within-group sums of squared deviations from their own sample means?", "168"
      )
    ],
    [
      workshop(
        "A Point Estimate and an Interval from One Sample",
        "Four independent observations from a normal population with known variance are 5, 7, 8 and 12. The population standard deviation is 2 and the 95% two-sided critical value is 1.96.",
        ["Estimate the population mean using the sample mean and explain why this estimator is unbiased.", "Find the standard error of the estimated mean and construct a 95% two-sided confidence interval.", "Use the same pivot for a 5% test of a population mean equal to 10 against the alternative that it differs from 10."],
        [
          math`The observed mean is $\bar x=(5+7+8+12)/4=8$. Each observation has expectation $\mu$, so $E(\bar X)=\mu$.`,
          math`The standard error is $\sigma/\sqrt n=2/2=1$. The interval is $8\pm1.96\cdot1$, or $[6.04,9.96]$.`,
          math`Under the null, $Z=(\bar X-10)/1\sim N(0,1)$. Its observed value is $-2$, whose absolute value exceeds 1.96. Reject the null hypothesis. The value 10 also lies outside the matching interval.`
        ],
        ["Compute the observed mean and use linearity of expectation to justify unbiasedness.", "Use the known population standard deviation in the standard error.", "For a two-sided test, compare the absolute statistic with the critical value."],
        "Write the length of the confidence interval for the mean as a decimal.", "3.92"
      ),
      workshop(
        "Did the Update Save Time? Use Paired Differences",
        math`Measure the same five people before and after an update. Subtract each person's time after the update from their time before it. The differences are $0,1,2,3,4$. Assume the differences across people are independent and follow the same normal distribution with unknown variance. With 4 degrees of freedom, use $t_{0.95}=2.132$ and $t_{0.975}=2.776$.`,
        ["Find the mean difference, the unbiased sample variance of the differences, and the estimated standard error of the mean difference.", "Test whether the population mean difference is greater than zero at a one-sided significance level of 5%.", "Construct a 95% two-sided confidence interval for the mean difference. Does it contain 0? Explain why its critical value differs from the one-sided test's critical value."],
        [
          math`The mean difference is 2, and the sum of squared deviations is $4+1+0+1+4=10$. The unbiased sample variance is $10/4=5/2$ and the estimated standard error is $\sqrt{(5/2)/5}=1/\sqrt2$.`,
          math`Test $H_0:\mu_d\le0$ against $H_1:\mu_d>0$. At the null boundary of zero, $T=\bar D/(S_D/\sqrt5)\sim t_4$. The rejection region is $T>2.132$. The observed value is $2\sqrt2\approx2.828$, so reject.`,
          math`The 95% two-sided interval is $2\pm2.776/\sqrt2$, approximately $[0.037,3.963]$. Both results support a positive difference here. The interval splits 5% between two tails, giving a larger positive critical value. For a statistic between 2.132 and 2.776, the one-sided test could reject zero while this interval still included zero.`
        ],
        ["Take differences within individuals and calculate the sample variance from the five differences.", "Shorter times after the update give positive differences. Use the right tail of the t distribution with 4 degrees of freedom.", "Use the 0.975 quantile for the two-sided interval and distinguish it from the one-sided quantile."],
        "Write the square of the estimated standard error as a fraction.", "1/2"
      ),
      workshop(
        "From Exponential Likelihood to an Exact Rejection Region",
        math`Four independent waiting times have the same exponential distribution with rate $\lambda>0$ and density $\lambda e^{-\lambda x}$ for $x>0$. The observed waits are $0.5,1,1.5,2$ minutes. You may use two facts. Twice a gamma variable with shape $k$ and rate 1 has distribution $\chi^2_{2k}$. A sum of independent rate-1 exponential variables follows that gamma distribution, with shape equal to the number of terms. The 0.95 quantile of $\chi^2_8$ is 15.507.`,
        [math`Write the likelihood and find the maximum likelihood estimate of $\lambda$.`, math`Start by scaling a single wait. Construct a chi-square pivot whose distribution does not depend on the unknown rate $\lambda$.`, math`At the 5% level, test $H_0:\lambda\ge2$ against $H_1:\lambda<2$. Give the rejection region in terms of the total waiting time and make a decision for these data.`],
        [
          math`Let $S=\sum_i X_i$. Independence gives $L(\lambda)=\lambda^4e^{-\lambda S}$. The first derivative of the log-likelihood is $4/\lambda-S$ and its second derivative is $-4/\lambda^2<0$. The stationary point is the unique maximum, $\hat\lambda=4/S$. At the observed $S=5$, the estimate is $4/5$.`,
          math`Let $Z_i=\lambda X_i$. Then $P(Z_i>z)=P(X_i>z/\lambda)=e^{-z}$ for $z>0$. The $Z_i$ are independent with rate 1, so their sum is gamma with shape 4. Thus $2\lambda S\sim\chi^2_8$, a distribution with no unknown parameter.`,
          math`A lower rate makes long total waits more likely, so use the upper tail. Under the null, the upper-tail probability is largest at the boundary $\lambda=2$ because $P_\lambda(S>s)=P(\chi^2_8>2\lambda s)$ decreases as $\lambda$ increases. At the boundary reject when $4S>15.507$, or $S>3.87675$. The observed total of 5 exceeds this cutoff, so reject.`
        ],
        ["Multiply the four densities in the likelihood and keep the sum of the waits in the exponent.", "Scale to rate 1, then multiply the gamma variable by 2 and give the correct degrees of freedom.", "Use the upper tail because a low rate gives longer waits. Set the cutoff at the boundary of the null hypothesis."],
        math`At $\lambda=2$, what observed chi-square value does the pivot give?`, "20"
      )
    ]
  ];
}
