if (I18n.en) registerUnit(2, String.raw`#0
N If $X$ is uniform on $(0,4)$, find $P(1<X<3)$.¦1/2¦The target interval has length 2 and the whole interval has length 4.
For a geometric random variable, $X$ counts the trials up to and including the first success. The trials are independent, with success probability $1/4$. What is $E(X)$?¦4¦3¦1/4¦3/4¦The count includes the successful trial. Its mean is $1/p$.
N The density of $X$ is $cx$ for $0<x<2$ and 0 elsewhere. Find $c$.¦1/2¦The density must integrate to one, so $c\int_0^2 x\,dx=2c=1$.
Suppose $X\sim N(3,4)$. Which quantity has a standard normal distribution?¦$(X-3)/2$¦$(X-3)/4$¦$X/2$¦$(X+3)/2$¦Subtract the mean and divide by the standard deviation, the square root of the variance 4.
If $X$ has a probability density, which value must equal $P(X=1)$?¦0¦$f(1)$¦$F(1)$¦1¦A single point has zero length, so its integral is zero.
N $X$ takes the values 0, 1 and 3 with probabilities 0.2, 0.5 and 0.3 respectively. What is $F(1)$?¦0.7¦The cumulative distribution function includes the endpoint. Add the probabilities at 0 and 1.
M2 Which properties must a cumulative distribution function have?¦It is nondecreasing¦It is right-continuous¦It has a derivative everywhere¦It must be strictly increasing¦A discrete distribution function has jumps and can be constant on an interval.
N Roll a fair die 6 times independently. What is the expected number of sixes?¦1¦Add the indicators of a six. Their total expectation is $6/6=1$.
The waiting time $X$ for an arrival is exponential with rate 2. What is $P(X>1)$?¦$e^{-2}$¦$1-e^{-2}$¦$e^{-1/2}$¦$1/2$¦For $x\ge0$, an exponential variable with rate $\lambda$ has survival function $e^{-\lambda x}$.
#1
Suppose $X\sim U(-1,2)$ and let $Y=X^2$. What is $P(Y\le1/4)$?¦$1/3$¦$1/6$¦$1/4$¦$1/2$¦The original values lie in $[-1/2,1/2]$, an interval of length 1 out of a total length of 3.
Arrivals follow a Poisson process with rate 3 per hour. What is the probability that exactly 1 person arrives in half an hour?¦$1.5e^{-1.5}$¦$3e^{-3}$¦$1-e^{-1.5}$¦$0.5e^{-3}$¦The Poisson mean for half an hour is 1.5. Use the probability of a count of one.
$X$ has density $2x$ for $0<x<1$. Let $Y=-\ln X$. For $y>0$, what is the density of $Y$?¦$2e^{-2y}$¦$2e^{-y}$¦$e^{-2y}$¦$1-e^{-2y}$¦The inverse function is $e^{-y}$. Multiply the original density at that point by the absolute derivative $e^{-y}$.
N Let $X\sim U(0,1)$ and $Y=\min(X,0.7)$. Find $P(Y=0.7)$.¦0.3¦All original values at or above 0.7 map to the same point.
M2 Suppose $X$ has a continuous cumulative distribution function $F$. Which statements hold?¦$F(X)\sim U(0,1)$¦$E[F(X)]=1/2$¦$F(X)$ must have a standard normal distribution¦The variance of $F(X)$ always equals 1¦The probability integral transform gives a uniform variable on the unit interval, with variance 1/12.
N Independent trials each succeed with probability 1/4. Stop at the third success. What is the expected number of failures before stopping?¦9¦The expected number of trials is $3/p=12$. Subtract the three successes.
$X$ takes the values $-1,0,1$ with equal probabilities. How large is the jump at 1 in the distribution function of $Y=X^2$?¦$2/3$¦$1/3$¦$1$¦$0$¦The jump equals the probability mass at 1. Both endpoints map to 1.
N If $X\sim U(-2,1)$, find $P(|X|>1/2)$.¦2/3¦The complementary interval has length 1 and probability 1/3.
Independent Poisson variables $X,Y$ have means 2 and 3 respectively. What is $P(X+Y=0)$?¦$e^{-5}$¦$e^{-6}$¦$1-e^{-5}$¦$5e^{-5}$¦The sum is zero only when both variables are zero. Multiply their probabilities.
#2
$X$ equals zero with probability $1/3$ and is otherwise uniform on $(0,1)$. Its distribution function is $F$. What is the point mass of $F(X)$ at $1/3$?¦$1/3$¦$0$¦$2/3$¦$1$¦We have $F(0)=1/3$. Every value from the continuous part gives a value strictly greater than 1/3 after the transformation.
N Suppose $X\sim U(-1,2)$. Given $X^2<1$, find $P(X^2<1/4\mid X^2<1)$.¦1/2¦The condition restricts X to $(-1,1)$, an interval of length 2. The smaller interval has length 1.
Let $X\sim U(0,1)$ and $Y=X(1-X)$. For $0<y<1/4$, what is $F_Y(y)$?¦$1-\sqrt{1-4y}$¦$\sqrt{1-4y}$¦$4y$¦$1-\sqrt{1-y}$¦The quadratic inequality selects the two outer intervals. The gap between the roots has length $\sqrt{1-4y}$.
$X$ has density $2x$ for $0<x<1$. Let $Y=1/X$. Which quantity is finite?¦$E(Y)$¦$E(Y^2)$¦$D(Y)$¦$E(Y^3)$¦The raw moment of order $k$ is $2\int_0^1x^{1-k}dx$. It converges exactly when $k<2$.
N Toss a fair coin independently until the first head. Let $T$ be the number of tosses. What is $P(T\text{ is even})$?¦1/3¦Sum the probabilities for even numbers of tosses to get $1/4+1/16+\cdots=1/3$.
If $X$ has a continuous distribution function $F$, what distribution does $Z=-\ln(1-F(X))$ have?¦Exponential with rate 1¦Standard normal¦Uniform¦Chi-square with 1 degree of freedom¦Let $U=F(X)$. Then $P(Z>z)=P(U>1-e^{-z})=e^{-z}$ for $z>0$.
N $X$ is uniform on $(-2,2)$ and $Y=\min(1,X^2)$. How large is the jump at 1 in the distribution function of $Y$?¦1/2¦The two intervals where $|X|\ge1$ have total length 2. They both map to the same point.
If $X\sim U(0,1)$ and $Y=\max(X,1-X)$, what is the distribution of $Y$?¦$U(1/2,1)$¦$U(0,1)$¦It has a point mass at $1/2$ of size $1/2$¦Its density is $2y$ for $0<y<1$¦On the support, the distribution function is $P(1-y\le X\le y)=2y-1$.
N The density of $X$ on $(0,1)$ is $3x^2$. Let $Z=\lfloor2X\rfloor$. Find $E(Z)$.¦7/8¦The event $Z=1$ has probability $1-(1/2)^3=7/8$. Otherwise Z is zero.
#case0
The Platform Clock¦The waiting time $X$ for the next train is uniform on $(0,10)$ minutes.
Step 1. What is the density of the waiting time on this interval?¦$1/10$¦$1/5$¦$x/10$¦$10$¦The constant density times the total interval length equals 1.
N Step 2. What is the probability of waiting more than 6 minutes?¦0.4¦Waiting longer than 6 minutes corresponds to an interval of length 4.
N Step 3. You have waited 4 minutes and the train has not arrived. What is the probability of waiting more than 2 additional minutes?¦2/3¦The possible total waiting times now lie in $(4,10)$. More than 2 additional minutes means a total above 6, giving a length ratio of $4/6$.
#case1
The Last Train's Tail Lights¦Start timing just as the previous train leaves. The time $X$ until the next train arrives is exponential with rate $1/4$ per minute.
Step 1. What is $P(X>4)$?¦$e^{-1}$¦$e^{-4}$¦$1-e^{-1}$¦$1/4$¦The exponential survival function is $e^{-x/4}$.
Step 2. You have already waited 4 minutes. What is the probability of waiting more than another 4 minutes?¦$e^{-1}$¦$e^{-2}$¦$1-e^{-2}$¦$e^{-1/2}$¦By the memoryless property, the time already spent waiting does not change the distribution of the remaining wait.
N Step 3. Given $X>4$, find the conditional expected total waiting time $X$ in minutes.¦8¦The mean extra wait is still 4 minutes. Add the 4 minutes already spent waiting.
#case2
Folded Time¦Suppose $X\sim U(-1,2)$ and let $Z=X^2$. Look for original values across the full support of X.
Step 1. At which interior point must the formula for the distribution function of $Z$ change?¦1¦0.5¦2¦3¦The negative root reaches the edge of the support when $-\sqrt z=-1$.
Step 2. For $0<z<1$, what is $F_Z(z)$?¦$2\sqrt z/3$¦$\sqrt z/3$¦$(1+\sqrt z)/3$¦$z/3$¦Both square roots lie in the interval. The original values between them span a length of $2\sqrt z$.
Step 3. For $1<z<4$, what is $f_Z(z)$?¦$1/(6\sqrt z)$¦$1/(3\sqrt z)$¦$1/(2\sqrt z)$¦$1/3$¦The distribution function on this interval is $(1+\sqrt z)/3$. Differentiate it.`);
