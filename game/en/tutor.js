(() => {
  'use strict';
  if (!I18n.en) return;

  const units = [
    {
      title: "Random Events and Probability",
      goals: ["Narrow down the sample space when a condition is given.","Weight the sources to find total and posterior probabilities.","Distinguish mutually exclusive events, independent events and mutually independent events."],
      cards: [
        { term: "Conditional probability",
          body: "If event $B$ has occurred and $P(B)>0$, then $P(A\\mid B)=P(A\\cap B)/P(B)$.",
          example: "A fair die shows at least 4. The possible results are 4, 5 and 6, so the chance of an even number is $2/3$." },
        { term: "Total probability and Bayes' rule",
          body: "Split the outcomes into sources that do not overlap and together cover every case. Multiply each source's probability by its success rate. The sum gives the overall success rate. Given a success, divide each source's contribution by that sum to get its posterior probability.",
          example: "Two machines supply parts in a ratio of 3 to 1. Their defect rates are in a ratio of 1 to 3. They contribute equally many defective parts on average, so a defective part is equally likely to come from either machine." },
        { term: "Independence",
          body: "Two events are independent when $P(A\\cap B)=P(A)P(B)$. For mutual independence, this product rule must hold for every subset of two or more events.",
          example: "On a single fair coin toss, heads and tails each have probability $1/2$, but their intersection has probability zero. They are mutually exclusive and dependent." }
      ],
      pitfalls: ["Recalculate the denominator when the given event changes.","For a posterior probability, use both the source's share and its conditional success rate.","Sampling without replacement usually changes the conditional probability of the next draw."]
    },
    {
      title: "One Random Variable and Its Distribution",
      goals: ["Use the definition of a distribution function to find probabilities.","Translate a condition on a transformed variable back to the original variable.","Choose a distribution for a count or a waiting time."],
      cards: [
        { term: "Cumulative distribution function",
          body: "The cumulative distribution function is $F(x)=P(X\\le x)$. For a discrete variable, a jump gives the probability at that point. For a continuous variable with a density, integrate the density over an interval to find its probability.",
          example: "If $P(X=0)=1/4$ and $P(X=1)=3/4$, then $F(0)=1/4$." },
        { term: "Transformations",
          body: "To find $P(g(X)\\le y)$, solve the inequality for $X$ and keep only values in its support.",
          example: "If $X\\sim U(-1,3)$, the solutions to $X^2\\le4$ lie in $[-2,2]$. The part in the support is $(-1,2]$, so the probability is $3/4$." },
        { term: "Counting and waiting",
          body: "Consider independent trials with the same success probability. The number of successes in a fixed number of trials has a binomial distribution. The number of trials up to and including the first success has a geometric distribution.",
          example: "Count the heads in five fair coin tosses for a binomial example. Count how many tosses it takes to get the first head for a geometric example." }
      ],
      pitfalls: ["A cumulative probability includes the endpoint. A discrete variable can put positive probability there.","For a square, check possible original values on both sides of zero.","Standardize a normal variable using its standard deviation. Take the square root if you are given its variance."]
    },
    {
      title: "Two Random Variables and Their Joint Distribution",
      goals: ["Find marginal distributions from a joint distribution.","Rescale the probabilities or density after fixing a condition.","Use intersections and complements to study a maximum or minimum."],
      cards: [
        { term: "Marginal distributions",
          body: "For a discrete joint table, sum over the other variable. For a joint density, integrate over all allowed values of the other variable.",
          example: "If the support is $0<y<x<1$, fix $x$ and integrate over $y$ from 0 to $x$ to find the marginal density of $X$." },
        { term: "Conditional distributions",
          body: "Where the marginal probability or density is positive, divide the joint probability or density by the marginal value for the variable being held fixed.",
          example: "If the joint density is constant inside the triangle above, then given $X=x$, the distribution of $Y$ is uniform on $(0,x)$." },
        { term: "Maximum and minimum",
          body: "A maximum is at most a threshold if every value is at most that threshold. A minimum is above a threshold if every value is above it. With mutually independent variables, these events are independent, so you can multiply their probabilities. Agreement with the product rule at a single threshold cannot establish independence.",
          example: "Roll two independent fair dice. The probability that the smaller number exceeds 4 is $(1/3)^2$." }
      ],
      pitfalls: ["On a support that is not rectangular, the integration limits can depend on the other variable.","Equal marginal distributions do not imply independence.","Write the intersection or complement for an extreme value before deciding whether to multiply probabilities."]
    },
    {
      title: "Moments, Variance and Covariance",
      goals: ["Find variance from raw moments.","Calculate and interpret covariance and correlation.","Handle linear combinations of correlated variables."],
      cards: [
        { term: "Expectation and variance",
          body: "For a finite second moment, $D(X)=E(X^2)-[E(X)]^2$. Expectation is linear. Multiplying a variable by a constant multiplies its variance by the square of that constant.",
          example: "If $D(X)=4$, then $D(3X+8)=36$." },
        { term: "Covariance and correlation",
          body: "$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$. To find the correlation coefficient, divide the covariance by the product of the two standard deviations, both of which must be positive.",
          example: "A variable $X$ symmetric about zero can have zero covariance with $X^2$, even though knowing $X$ fixes $X^2$." },
        { term: "Linear combinations",
          body: "$D(aX+bY)=a^2D(X)+b^2D(Y)+2ab\\operatorname{Cov}(X,Y)$.",
          example: "If $X$ and $Y$ are uncorrelated and each has variance 2, then $D(X-Y)=4$." }
      ],
      pitfalls: ["Square the linear coefficient when computing a variance.","Use the product of the standard deviations in the denominator of a correlation coefficient.","Zero covariance means the variables are uncorrelated. To establish independence, you need more information about their joint distribution."]
    },
    {
      title: "Laws of Large Numbers, the Central Limit Theorem and Sampling Distributions",
      goals: ["Match each law of large numbers with its conditions and conclusion.","Use the correct scale to standardize a sum or a mean.","Choose a sampling distribution for observations from a normal population."],
      cards: [
        { term: "Three laws of large numbers",
          body: "Bernoulli's law applies to independent success indicators with the same distribution. Khinchin's law assumes independent, identically distributed observations with $E\\lvert X\\rvert<\\infty$. A Chebyshev bound controls the variation of the average for independent observations whose variances have a common upper bound.",
          example: "Suppose independent readings each have mean zero and variance at most 4. Even if their distributions differ, the chance that the sample mean differs from zero by at least $\\varepsilon>0$ is at most $4/(n\\varepsilon^2)$." },
        { term: "Central limit theorem",
          body: "For independent, identically distributed observations with mean $\\mu$ and finite positive variance $\\sigma^2$, subtract $n\\mu$ from their sum and divide by $\\sigma\\sqrt n$. The distribution of this quantity approaches the standard normal distribution.",
          example: "For 100 independent, identically distributed observations with standard deviation 2, the sum has standard deviation 20 and the sample mean has standard error 0.2." },
        { term: "Normal sampling distributions",
          body: "Take $n>1$ independent observations from the same normal population with positive variance. If $S^2$ uses denominator $n-1$, then $(n-1)S^2/\\sigma^2$ follows $\\chi^2_{n-1}$ and $\\sqrt n(\\bar X-\\mu)/S$ follows $t_{n-1}$. Divide each of two independent chi-square variables by its degrees of freedom, then take their ratio to obtain an $F$ distribution.",
          example: "For a normal sample of size 10 with unknown variance, use $t_9$ for exact inference about the mean." }
      ],
      pitfalls: ["A law of large numbers describes where an average concentrates. A central limit theorem describes the limiting distribution of its standardized fluctuations.","Use $\\sigma\\sqrt n$ for a sum and $\\sigma/\\sqrt n$ for a mean.","Estimating the mean costs one degree of freedom in the sum of squared deviations."]
    },
    {
      title: "Parameter Estimation and Hypothesis Testing",
      goals: ["Compare the bias, variance and mean squared error of estimators.","Build a confidence interval from a standard error and a critical value.","Choose the rejection region using the direction of the alternative hypothesis."],
      cards: [
        { term: "Evaluating point estimators",
          body: "An estimator is unbiased if $E_\\theta(T)=\\theta$ for every allowed $\\theta$. Its mean squared error is its variance plus the square of its bias.",
          example: "Of two unbiased estimators of the same parameter, the one with the smaller variance has the smaller mean squared error." },
        { term: "Confidence intervals",
          body: "For independent observations from the same normal population, an equal-tailed two-sided interval for the mean is the sample mean plus or minus the critical value times the standard error. Use $z$ if the population standard deviation is known. Use the $t$ statistic if it is unknown.",
          example: "With population standard deviation 4 and sample size 64, the standard error is 0.5. A two-sided 95% $z$ interval has a margin of error of 0.98." },
        { term: "Rejection regions",
          body: "Take the sample mean minus the null boundary value, divided by the positive standard error. For $\\mu>\\mu_0$ use the upper tail, for $\\mu<\\mu_0$ the lower tail, and for $\\mu\\ne\\mu_0$ both tails. The significance level limits the probability of rejecting a true null hypothesis.",
          example: "With an upper-tail critical value of 1.645, $Z=-2$ falls outside the rejection region." }
      ],
      pitfalls: ["The confidence level describes the coverage rate over repeated samples.","For paired data, analyze the within-pair differences when they are independent across pairs.","Failing to reject means the evidence is insufficient to reject the null hypothesis."]
    }
  ];

  const variants = [
    [
      [
        (a, b, c) => ({
          skill: "Conditional sample spaces without replacement",
          stem: `A box holds ${a} blue tickets and ${b} white tickets. Draw two tickets at random without replacement. Given that the first is blue, what is the probability that the second is white?`,
          hint: "Remove the first ticket before counting the tickets of each color.",
          reason: `After one blue ticket is removed, ${a+b-1} tickets remain. Of those, ${b} are white.`
        }),
        (a, b, c) => ({
          skill: "Total probability with source weights",
          stem: `Supplier A provides $${a}/10$ of the items and B provides the rest. The defect rates are $${b}/10$ for A and $${c}/10$ for B. What is the probability that a randomly chosen item is defective?`,
          hint: "Divide the items into two mutually exclusive groups by supplier.",
          reason: "Multiply each supplier's share by its defect rate, then add the two contributions."
        }),
        (a, b, c) => ({
          skill: "Exactly one success in independent trials",
          stem: `Two independent attempts have success probabilities $${a}/10$ and $${b}/10$. What is the probability of exactly one success?`,
          hint: "Consider the two possible orders for success and failure.",
          reason: "The two orders are mutually exclusive. Within each order, independence lets you multiply the probabilities."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Drawing without replacement, given at least one red",
          stem: `Draw two tickets at random without replacement from ${a} red and ${b} blue tickets. Given at least one red ticket, what is the probability of exactly one red ticket?`,
          hint: "The unordered pairs that satisfy the condition are still equally likely.",
          reason: "The pairs with exactly one red ticket have one red and one blue. The denominator also counts pairs with two red tickets."
        }),
        (a, b, c) => ({
          skill: "Finding the source with Bayes' rule",
          stem: `Printer A makes $${a}/10$ of the tickets and B makes the rest. Their misprint rates are $${b}/10$ and $${c}/10$, respectively. A randomly chosen ticket is misprinted. What is the probability it came from B?`,
          hint: "Find the joint probability of a misprint from each source.",
          reason: "Divide the probability of a misprint from B by the overall probability of a misprint."
        }),
        (a, b, c) => ({
          skill: "Independent events and their complement",
          stem: `Three scanners recognize a ticket with probabilities $${a}/10$, $${b}/10$ and $${c}/10$. Their results are mutually independent. What is the probability that at least one scanner succeeds?`,
          hint: "What would have to happen for none of the scanners to succeed?",
          reason: "Multiply the three failure probabilities to find the probability of no successes, then subtract from 1."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Counting equally likely ordered outcomes",
          stem: `Roll two independent fair ${a+b+5}-sided dice, each numbered 1 through ${a+b+5}. Their sum is ${b+2}. What is the conditional probability that the first die shows 1?`,
          hint: "List the values of the first die and check which leave a possible value for the second.",
          reason: "Given this sum, the first die can show any integer from 1 to one less than the sum. Each value gives one equally likely ordered pair."
        }),
        (a, b, c) => ({
          skill: "Bayes' rule with a shared hidden source",
          stem: `Select machine A with probability $${a}/10$ and machine B otherwise. Make two test prints. Given the machine, the two prints are independent. A and B have misprint rates $${b}/10$ and $${c}/10$, respectively. Both prints are misprinted. What is the posterior probability of having chosen A?`,
          hint: "Both prints come from the same machine. Find the likelihood of the two misprints separately for each machine.",
          reason: "For a given machine, square its misprint rate and multiply by its prior probability. Divide A's contribution by the sum for both machines."
        }),
        (a, b, c) => ({
          skill: "First success in alternating independent trials",
          stem: `A and B take turns, starting with A. Their success probabilities per attempt are $${a}/10$ and $${b}/10$, respectively. All attempts are independent. What is the probability that A is first to succeed?`,
          hint: "If both fail in one round, they return to the same situation as at the start.",
          reason: "Let $p$ be A's chance of winning. A can win immediately, or both players can fail and A can still win with probability $p$. Write the equation and solve for $p$."
        })
      ]
    ],
    [
      [
        (a, b, c) => ({
          skill: "Endpoints of a discrete distribution function",
          stem: `$X$ takes the values 0, 1 and 2. The probabilities at 0 and 1 are $${a}/20$ and $${b}/20$, respectively. The remaining probability is at 2. Find $F_X(1)$.`,
          hint: "The definition of the cumulative distribution function includes equality.",
          reason: "Add the probabilities at both 0 and 1."
        }),
        (a, b, c) => ({
          skill: "Reversing a monotone transformation",
          stem: `$X$ is uniform on $(0,${a+b})$. Let $Y=${c}X+1$. Find $P(Y\\le ${c*a+1})$.`,
          hint: "Rewrite the event as an inequality for $X$.",
          reason: "Find the interval from 0 up to the corresponding cutoff for $X$. Divide its length by the full length of the support."
        }),
        (a, b, c) => ({
          skill: "Zero successes in binomial trials",
          stem: `Make ${c} independent attempts, each with success probability $${a}/10$. What is the probability that none succeeds?`,
          hint: "Zero successes means every attempt fails.",
          reason: "Take the complement of the success probability for one trial, then multiply the failure probabilities using independence."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Normalizing a density",
          stem: `A density is $f(x)=kx$ for $0<x<${a}$ and zero elsewhere. Find $k$.`,
          hint: "A density integrates to 1 over the real line.",
          reason: "Integrate the linear function over its support and set the result equal to 1."
        }),
        (a, b, c) => ({
          skill: "Squaring and restricting to the support",
          stem: `Let $X\\sim U(-${a},${a+b+c})$. Find $P(X^2\\le ${(a+b)**2})$.`,
          hint: "Solve the squared inequality, then intersect its solutions with the support of $X$.",
          reason: "The original support cuts off the left end. The right end is the positive square root of the threshold. Take the ratio of interval lengths."
        }),
        (a, b, c) => ({
          skill: "Exactly one binomial success",
          stem: `In ${b} independent trials, each has success probability $${a}/10$. What is the probability of exactly one success?`,
          hint: "Choose the position of the one success. How many choices are there?",
          reason: "Each possible position gives one success and failures on all other trials. The positions are mutually exclusive, so add their probabilities."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Distribution function of a mixture",
          stem: `With probability $${a}/10$, set $X=0$. Otherwise draw $X$ uniformly from $(-${b},${c})$. Find $F_X(0)$.`,
          hint: "Combine the contributions from the point mass and the part of the uniform interval at or below zero.",
          reason: "Include the whole point mass. Multiply the weight of the uniform branch by the fraction of its interval at or below zero."
        }),
        (a, b, c) => ({
          skill: "A quantile after taking the absolute value",
          stem: `Let $X\\sim U(-${a},${a+b+c})$ and $Y=|X|$. Find $y$ such that $P(Y\\le y)=${2*a+b}/${2*a+b+c}$.`,
          hint: "Compare the target probability with $F_Y$ at the absolute value of the left endpoint.",
          reason: `Between the absolute left endpoint and the right endpoint, the interval for $X$ has length $${a}+y$. Divide this by the full support length, set the result equal to the target probability and solve.`
        }),
        (a, b, c) => ({
          skill: "Conditional tail probability for a geometric variable",
          stem: `Repeat independent attempts with success probability $${a}/10$ each time. Let $T$ be the number of attempts up to and including the first success. Find $P(T>${b+c}\\mid T>${b})$.`,
          hint: "Given the initial failures, has the success rate on any future attempt changed?",
          reason: "By independence, only the additional consecutive failures after the known run of failures need to be counted."
        })
      ]
    ],
    [
      [
        (a, b, c) => ({
          skill: "A marginal probability from a joint table",
          stem: `The probabilities of $(X,Y)$ at $(0,0),(0,1),(1,0),(1,1)$ are proportional to ${a}, ${b}, ${c} and ${a+b}, in that order. Find $P(X=1)$.`,
          hint: "Group the cells that have the same value of $X$.",
          reason: "Add the third and fourth weights, then divide by the total weight of all four cells."
        }),
        (a, b, c) => ({
          skill: "A conditional probability from a joint table",
          stem: `The probabilities of $(X,Y)$ at $(0,0),(0,1),(1,0),(1,1)$ are proportional to ${a}, ${b}, ${c} and ${a+b}, in that order. Find $P(X=1\\mid Y=0)$.`,
          hint: "Discard cells whose second coordinate fails the condition.",
          reason: "Only the first and third cells remain. Divide the third cell's weight by their combined weight."
        }),
        (a, b, c) => ({
          skill: "Distribution of a maximum under independence",
          stem: `Independent variables $X,Y$ satisfy $P(X\\le ${c})=${a}/10$ and $P(Y\\le ${c})=${b}/10$. Find $P(\\max(X,Y)\\le ${c})$.`,
          hint: "If the maximum is at most the threshold, what must be true of each variable?",
          reason: "Both variables must be at most the threshold. Independence lets you multiply the probabilities."
        })
      ],
      [
        (a, b, c) => ({
          skill: "A marginal probability on a triangular support",
          stem: `$(X,Y)$ is uniform on the triangle $0<y<x<${a+b}$. Find $P(X\\le ${a})$.`,
          hint: "The part satisfying the event is a triangle similar to the full triangle.",
          reason: "For similar triangles, the area ratio is the square of the ratio of corresponding side lengths."
        }),
        (a, b, c) => ({
          skill: "Conditioning on a slice of a uniform density",
          stem: `$(X,Y)$ is uniform on $0<y<x<${a+b+c}$. Use the conditional density to find $P(Y\\le ${a}\\mid X=${a+b})$.`,
          hint: "Fix the horizontal coordinate and look at the vertical segment that remains.",
          reason: "The conditional density is constant on this segment. Divide the length meeting the condition on $Y$ by the full segment length."
        }),
        (a, b, c) => ({
          skill: "The minimum and its complement",
          stem: `$X,Y$ are independent, with $P(X\\le ${c})=${a}/10$ and $P(Y\\le ${c})=${b}/10$. Find $P(\\min(X,Y)\\le ${c})$.`,
          hint: "First express the event that the minimum is above the threshold.",
          reason: "Both variables must exceed the threshold for the minimum to exceed it. Multiply those probabilities, then take the complement."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Integrating a nonuniform joint density",
          stem: `The joint density of $(X,Y)$ is proportional to $x$ on $0<y<x<${a+b}$ and zero elsewhere. Find $P(X\\le ${a})$.`,
          hint: "Hold $x$ fixed and integrate along $y$ first. Then find the required proportion along the horizontal axis.",
          reason: "Integrating over $y$ contributes another factor of $x$. The marginal density is proportional to $x^2$. Take the ratio of the integral up to the cutoff to the integral over the full support."
        }),
        (a, b, c) => ({
          skill: "Normalizing a nonuniform conditional density",
          stem: `The joint density of $(X,Y)$ is proportional to $y$ on $0<y<x<${a+b+c}$ and zero elsewhere. Use the conditional density to find $P(Y\\le ${a}\\mid X=${a+b})$.`,
          hint: "Along the same vertical slice, probability is proportional to the integral of the density.",
          reason: "At fixed $x$, the weight is proportional to $y$. Integrate from zero to each upper limit and take the ratio. Each integral is half the square of its upper limit."
        }),
        (a, b, c) => ({
          skill: "Finding a quantile of a maximum",
          stem: `Two independent variables are both uniform on $(0,${a+b})$. Find $t$ such that $P(\\max(X,Y)\\le t)=${a*a}/${(a+b)**2}$.`,
          hint: "Within the support, write the cumulative probability of the maximum as a function of $t$.",
          reason: "Independence gives the square of one variable's distribution function. Take the nonnegative square root and multiply by the interval length."
        })
      ]
    ],
    [
      [
        (a, b, c) => ({
          skill: "Variance from the second raw moment",
          stem: `Given $E(X)=${a}$ and $E(X^2)=${a*a+b+c}$, find $D(X)$.`,
          hint: "Distinguish the second raw moment from the square of the mean.",
          reason: "Subtract the square of the mean from the second raw moment."
        }),
        (a, b, c) => ({
          skill: "Covariance from a mixed moment",
          stem: `Given $E(X)=${a}$, $E(Y)=${b}$ and $E(XY)=${a*b-c}$, find $\\operatorname{Cov}(X,Y)$.`,
          hint: "First calculate the product of the two means.",
          reason: "Subtract the product of the means from the mean of the product."
        }),
        (a, b, c) => ({
          skill: "Variance after scaling and shifting",
          stem: `Given $D(X)=${a}$, find $D(${b}X-${c})$.`,
          hint: "Adding a constant leaves the distance of each value from the mean unchanged.",
          reason: "Scaling multiplies every deviation by the linear coefficient. Squaring the deviation squares that coefficient as well."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Variance of a two-point distribution",
          stem: `$X$ equals ${a} with probability $${b}/10$ and $-${c}$ otherwise. Find $D(X)$.`,
          hint: "Write the variable as a constant plus a multiple of a success indicator.",
          reason: `Let $I$ indicate that $X$ is positive. Then $X=${a+c}I-${c}$. Multiply the Bernoulli variance by the square of the distance between the two values.`
        }),
        (a, b, c) => ({
          skill: "From covariance to correlation",
          stem: `The standard deviations of $X$ and $Y$ are ${a} and ${b}, respectively, and $\\operatorname{Cov}(X,Y)=-${a*b*c}/10$. Find their correlation coefficient.`,
          hint: "Use the standard deviations to account for the scale of the two variables.",
          reason: "Divide the covariance by the product of the standard deviations. The sign stays negative."
        }),
        (a, b, c) => ({
          skill: "Variance of a difference with correlated variables",
          stem: `Given $D(X)=${a*a}$, $D(Y)=${b*b}$ and $\\operatorname{Cov}(X,Y)=${a*b}/${c}$, find $D(2X-Y)$.`,
          hint: "Expand the squared deviations and keep the sign of the cross term.",
          reason: "The coefficients are 2 and minus 1. Multiply the two variances by 4 and 1, respectively, and the covariance by minus 4."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Variance after a nonlinear transformation",
          stem: `$X$ takes each of the values $-${a}$ and $${a}$ with probability $${b}/20$ and takes 0 otherwise. Find $D(X^2)$.`,
          hint: "Find the two-point distribution of the squared variable first.",
          reason: "Both nonzero values become the same squared value. Combine their probabilities and apply the variance formula for a two-point distribution."
        }),
        (a, b, c) => ({
          skill: "Covariance from a shared random variable",
          stem: `$U,V,W$ are pairwise independent, with variances ${a}, ${b} and ${c}, respectively. Let $X=${b}U+V$ and $Y=-${c}U+W$. Find $\\operatorname{Cov}(X,Y)$.`,
          hint: "Expand using linearity in each argument. Look for a variable that appears on both sides.",
          reason: "Different underlying variables have zero covariance. Only the term involving $U$ twice remains. Multiply its two coefficients by $D(U)$."
        }),
        (a, b, c) => ({
          skill: "Constructing an uncorrelated residual",
          stem: `Given $D(X)=${a*a}$, $D(Y)=${b*b}$ and $\\operatorname{Cov}(X,Y)=${a*b}/${c}$, find $k$ such that $X$ and $Y-kX$ are uncorrelated.`,
          hint: "Write the required condition as a covariance equation in $k$.",
          reason: "By linearity, $\\operatorname{Cov}(X,Y)-kD(X)=0$. Solve this linear equation for $k$."
        })
      ]
    ],
    [
      [
        (a, b, c) => ({
          skill: "Limit of a Bernoulli success frequency",
          stem: `Repeat independent trials with success probability $${a}/10$. Let $F_n$ be the fraction of successes in the first $n$ trials. What number does $F_n$ converge to in probability?`,
          hint: "Write the success frequency as the average of the success indicators.",
          reason: "By Bernoulli's law of large numbers, the frequency converges in probability to the success probability of one trial."
        }),
        (a, b, c) => ({
          skill: "Standard error of the sample mean",
          stem: `A sample of ${b*b} independent, identically distributed observations comes from a population with standard deviation ${a*c}. Find the standard error of the sample mean.`,
          hint: "The variance of the mean is the variance of one observation divided by the sample size.",
          reason: "Take the square root of the variance of the mean to obtain its standard error."
        }),
        (a, b, c) => ({
          skill: "Degrees of freedom for a one-sample t statistic",
          stem: `Take ${a+b+c} independent observations from the same normal population with positive variance. Let $n$ be the sample size. The sample standard deviation $S$ is computed using $n-1$ as the variance denominator. How many degrees of freedom does $\\sqrt n(\\bar X-\\mu)/S$ have?`,
          hint: "The deviations used in the sample variance are measured from the estimated sample mean.",
          reason: "The deviations sum to zero, leaving $n-1$ degrees of freedom for the $t$ statistic."
        })
      ],
      [
        (a, b, c) => ({
          skill: "A Chebyshev bound",
          stem: `There are ${a*b*b*10} independent observations, each with mean 0 and variance at most ${c}. Bound $\\operatorname{Var}(\\bar X)$ using the upper bound on each variance, then apply Chebyshev's inequality to $P(|\\bar X|\\ge 1/${b})$. What is the resulting upper bound?`,
          hint: "Bound the variance of the mean first. Then use the square of the deviation threshold.",
          reason: "By independence, the variance of the mean is at most the bound for one variance divided by the sample size. Divide this by the square of the threshold."
        }),
        (a, b, c) => ({
          skill: "Standardizing a sum",
          stem: `There are ${b*b*16} independent, identically distributed observations, each with mean ${c} and standard deviation ${a}. Use the central limit theorem to approximate the distribution of the sum. What standardized value corresponds to a cutoff of $${b*b*16*c+c*a*b}$?`,
          hint: "Subtract the mean of the sum, then divide by the standard deviation of the sum.",
          reason: "Compute the mean and standard deviation of the full sum. Use them to center and scale the given cutoff."
        }),
        (a, b, c) => ({
          skill: "Observed value of a chi-square pivot",
          stem: `Take ${a+b+1} independent observations from the same normal population. The population variance is ${c} and the observed unbiased sample variance is ${a*c}. Find the observed value of the chi-square pivot.`,
          hint: "Write down the chi-square pivot corresponding to the unbiased sample variance.",
          reason: "Divide the sample variance by the population variance and multiply by the degrees of freedom in the sum of squared deviations."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Khinchin's law and the finite-variance central limit theorem",
          stem: `Waiting times are independent and identically distributed with mean ${a+b}, finite $E|X|$ and infinite variance. Which statement follows?`,
          hint: "Check which conclusion needs a finite first absolute moment and which needs a finite second moment.",
          reason: "Khinchin's law of large numbers requires independent, identically distributed observations with a finite first absolute moment.",
          options: [
            `The sample mean converges in probability to ${a+b}.`,
            "The sample mean converges in probability to zero.",
            "The finite-variance central limit theorem applies directly.",
            "With just two observations, the sample mean equals the population mean exactly."
          ]
        }),
        (a, b, c) => ({
          skill: "Limiting variance for two sample means",
          stem: `Two samples are independent of each other, with independent, identically distributed observations within each sample. Their sizes are $n$ and $${b}n$ and their population variances are ${a} and ${c}, respectively. Find the variance of the limiting normal distribution of $\\sqrt n(\\bar X-\\bar Y-(\\mu_X-\\mu_Y))$.`,
          hint: "Find each sample mean's contribution after both are multiplied by the same scale factor.",
          reason: "After scaling by $\\sqrt n$, the first sample contributes its population variance. Divide the second population variance by the sample size multiplier. Independence means the variances add for the difference."
        }),
        (a, b, c) => ({
          skill: "An F pivot from two chi-square variables",
          stem: `Two independent normal samples have sizes ${a+c+1} and ${b+c+1}. Within each sample the observations are independent and identically distributed. The standardized sums of squared deviations about the two sample means are $Q_1=${a}$ and $Q_2=${b}$. Find the observed $F$ pivot with the first sample in the numerator.`,
          hint: "Before taking the ratio, divide each chi-square variable by its degrees of freedom.",
          reason: "Each group's degrees of freedom equal its sample size minus one. Divide each chi-square value by its own degrees of freedom, then divide the first result by the second."
        })
      ]
    ],
    [
      [
        (a, b, c) => ({
          skill: "A point estimate using the sample mean",
          stem: `An independent, identically distributed sample contains three observations, ${a}, ${b} and ${c}. Use the sample mean to estimate the population mean. What is the estimate?`,
          hint: "Each observation has equal weight in the sample mean.",
          reason: "Add the three observations and divide by three."
        }),
        (a, b, c) => ({
          skill: "Margin of error for a normal mean",
          stem: `Take ${b*b} independent observations from the same normal population with known standard deviation ${a}. A two-sided confidence interval uses the critical value $1.96$. What is its margin of error (half-width)?`,
          hint: "Find the standard error of the sample mean first.",
          reason: "Multiply the critical value by the population standard deviation and divide by the square root of the sample size."
        }),
        (a, b, c) => ({
          skill: "Standardizing for an upper-tail test of a mean",
          stem: `An independent sample from one normal population has sample mean ${a+b} and known standard error ${c}. The mean at the null boundary is ${a}. What is the observed $Z$ statistic for the upper-tail test?`,
          hint: "Center the sample mean at the value on the boundary of the null hypothesis.",
          reason: "Subtract the null boundary mean from the sample mean and divide by the known standard error."
        })
      ],
      [
        (a, b, c) => ({
          skill: "Mean squared error of an estimator",
          stem: `An estimator $T$ has bias $-${a}/10$ and variance $${b}/100$. Find its mean squared error.`,
          hint: "Measure squared error relative to the true parameter.",
          reason: "Add the variance of the estimator to the square of its bias."
        }),
        (a, b, c) => ({
          skill: "Finding the sample size for a margin of error",
          stem: `Take independent observations from one normal population with known standard deviation ${a+c}. A two-sided interval for the mean uses the critical value 1.96. The margin of error must be at most ${b}. What is the smallest whole-number sample size?`,
          hint: "Solve the margin-of-error inequality for a lower bound on the sample size.",
          reason: "Multiply the critical value by the standard deviation and divide by the required margin. Square the result and round up."
        }),
        (a, b, c) => ({
          skill: "Recovering a sample-mean cutoff from a Z rejection region",
          stem: `An upper-tail test concerns a normal population mean. The sample consists of independent, identically distributed observations. The known standard error of the mean is ${a}, the null boundary mean is ${b+c} and the critical value is 1.645. For a rejection region $\\bar X>k$, find $k$.`,
          hint: "Express the $Z$ statistic in terms of the sample mean under the null boundary.",
          reason: "Rearrange the upper-tail inequality. The cutoff is the null boundary mean plus the critical value times the standard error."
        })
      ],
      [
        (a, b, c) => ({
          skill: "A minimum-variance linear unbiased estimator",
          stem: `Independent $X$ and $Y$ both have mean $\\theta$. Their variances are ${a} and ${b+c}, respectively. Which weight $w$ minimizes the variance of $wX+(1-w)Y$?`,
          hint: "Express the variance of the combination as a quadratic in $w$.",
          reason: "Independence makes the covariance zero. Minimize the sum of the two weighted variance terms. The weight on $X$ is the variance of $Y$ divided by the sum of the two variances."
        }),
        (a, b, c) => ({
          skill: "An interval for two means with known variances",
          stem: `Two independent normal samples have independent, identically distributed observations within each sample. Their sample means are ${a+b} and ${b}, and the known variances of these means are $${c*c}/4$ and $${3*c*c}/4$. Use a critical value of 1.96 for a two-sided interval for the difference in population means (first minus second). Find the upper endpoint.`,
          hint: "Add the variances of the two sample means before taking the square root.",
          reason: "The point estimate is the difference of the sample means. Its variance is the sum of their variances. Add the critical value times the standard error to the point estimate."
        }),
        (a, b, c) => ({
          skill: "A paired t statistic",
          stem: `Each subject is measured twice, giving ${b*b} pairs. Differences (after minus before) are independent and identically normally distributed across subjects. The sample mean difference is $-${a}$ and the sample standard deviation of the differences is ${c}, using denominator $n-1$ in the sample variance. Test whether the population mean difference is zero. What is the observed $t$ statistic?`,
          hint: "The sampling unit is the difference within each subject.",
          reason: "Use a one-sample $t$ test on the differences. Divide the sample mean difference by its estimated standard error."
        })
      ]
    ]
  ];

  window.Tutor.units = units;
  window.Tutor.localizeVariant = (question, unit, level, slot, a, b, c) => ({
    ...question,
    ...variants[unit - 1][level][slot](a, b, c)
  });
})();
